import { after } from "next/server";
import { inquiryRequestSchema } from "@/lib/inquiries/schema";
import {
	hashSubmissionKey,
	isValidSubmissionKey,
	normalizeInquiry,
	requestDigest,
} from "@/lib/inquiries/canonical";
import { acceptInquiry } from "@/lib/inquiries/store";
import { startOwnerNotification } from "@/lib/notify/start";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { clientIpFrom, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const preferredRegion = "cle1";

const MAX_BODY_BYTES = 32_768;

function errorResponse(status: number, code: string, message: string) {
	return Response.json({ error: { code, message } }, { status });
}

// Durable inquiry acceptance (dossier section 10). Only the Postgres
// transaction determines acceptance; a 202 means "request received", nothing
// more. Success is never shown for a non-2xx.
export async function POST(req: Request) {
	// 1. Content type and body size.
	const contentType = req.headers.get("content-type") ?? "";
	if (!contentType.toLowerCase().includes("application/json")) {
		return errorResponse(400, "invalid_content_type", "Expected application/json.");
	}
	const declaredLength = Number(req.headers.get("content-length") ?? "0");
	if (declaredLength > MAX_BODY_BYTES) {
		return errorResponse(400, "body_too_large", "Request body is too large.");
	}
	let rawBody: string;
	try {
		rawBody = await req.text();
	} catch {
		return errorResponse(400, "unreadable_body", "Could not read request body.");
	}
	if (rawBody.length > MAX_BODY_BYTES) {
		return errorResponse(400, "body_too_large", "Request body is too large.");
	}

	// 2. Abuse checks: route rate limit, then strict reCAPTCHA.
	const ip = clientIpFrom(req.headers);
	if (isRateLimited(`inquiries:min:${ip}`, 5, 60_000) ||
		isRateLimited(`inquiries:hour:${ip}`, 20, 3_600_000)) {
		return errorResponse(429, "rate_limited", "Too many requests. Please try again later.");
	}

	let parsedJson: unknown;
	try {
		parsedJson = JSON.parse(rawBody);
	} catch {
		return errorResponse(400, "invalid_json", "Request body is not valid JSON.");
	}

	// Submission key: generated client-side per form attempt, sent as a header,
	// never stored raw and never placed in analytics or URLs.
	const submissionKey = req.headers.get("idempotency-key") ?? "";
	if (!isValidSubmissionKey(submissionKey)) {
		return errorResponse(400, "invalid_idempotency_key", "Missing or invalid Idempotency-Key header.");
	}

	// 3. Shared normalized schema + allowlists.
	const parsed = inquiryRequestSchema.safeParse(parsedJson);
	if (!parsed.success) {
		return errorResponse(422, "invalid_fields", "One or more fields are invalid.");
	}

	const recaptcha = await verifyRecaptcha(parsed.data.recaptchaToken);
	if (recaptcha.outcome === "fail") {
		return errorResponse(429, "abuse_suspected", "Request could not be verified.");
	}
	if (recaptcha.outcome === "unavailable") {
		return errorResponse(503, "verification_unavailable",
			"We can't accept your request right now. Please retry, or call or text us directly.");
	}

	// 4-6. Canonicalize, digest, hash key.
	const normalized = normalizeInquiry(parsed.data.form);
	if (normalized.email === null && normalized.phoneE164 === null) {
		return errorResponse(422, "invalid_fields", "Provide an email address or phone number.");
	}
	const digest = requestDigest(normalized);
	const keyHash = hashSubmissionKey(submissionKey);

	// 7-8. One transaction: insert inquiry plus accepted event, commit.
	let result;
	try {
		result = await acceptInquiry({
			submissionKeyHash: keyHash,
			requestDigest: digest,
			inquiry: normalized,
			acquisition: parsed.data.acquisition,
		});
	} catch {
		return errorResponse(503, "acceptance_unavailable",
			"We can't accept your request right now. Please retry, or call or text us directly.");
	}

	if (result.outcome === "conflict") {
		return errorResponse(409, "key_payload_mismatch",
			"This submission key was already used for different content.");
	}

	// 9. Schedule Workflow start after commit and after the response; a start
	// failure leaves the inquiry pending for the sweep.
	if (result.outcome === "accepted") {
		const inquiryId = result.inquiryId;
		after(async () => {
			await startOwnerNotification(inquiryId, "api");
		});
	}

	return Response.json(
		{
			inquiryId: result.inquiryId,
			acceptedAt: result.acceptedAt,
			duplicate: result.outcome === "duplicate",
		},
		{ status: 202 }
	);
}
