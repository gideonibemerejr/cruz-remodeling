import { Resend } from "resend";
import type { ReactNode } from "react";

// Mail adapter (dossier section 6, portability): all provider access goes
// through this seam. A replacement provider maps its IDs and delivery states
// into the existing event vocabulary.

export type SendOutcome =
	| { ok: true; providerId: string }
	| { ok: false; retryable: boolean; errorCode: string; retryAfterMs?: number };

const RETRYABLE_ERROR_NAMES = new Set([
	"rate_limit_exceeded",
	"application_error",
	"internal_server_error",
]);

// Terminal per dossier section 11: invalid config/credential/recipient and
// exhausted quota do not retry.
const TERMINAL_ERROR_CODES: Record<string, string> = {
	missing_api_key: "invalid_config",
	invalid_api_key: "invalid_config",
	invalid_from_address: "invalid_config",
	invalid_to_address: "invalid_recipient",
	validation_error: "invalid_request",
	not_found: "invalid_config",
	missing_required_field: "invalid_request",
	daily_quota_exceeded: "quota_exhausted",
	monthly_quota_exceeded: "quota_exhausted",
	quota_exceeded: "quota_exhausted",
};

function isProduction(): boolean {
	return process.env.VERCEL_ENV === "production";
}

/**
 * Preview/test isolation guard (dossier sections 5 and 16): outside
 * production, only Resend test recipients may receive email — never Cruz,
 * never any real mailbox.
 */
export function assertRecipientAllowed(to: string): void {
	if (!isProduction() && !to.endsWith("@resend.dev")) {
		throw new Error(
			`Refusing non-production send to non-test recipient (must be *@resend.dev)`
		);
	}
}

export async function sendMail(input: {
	to: string;
	from: string;
	subject: string;
	react?: ReactNode;
	text?: string;
	idempotencyKey: string;
}): Promise<SendOutcome> {
	try {
		assertRecipientAllowed(input.to);
	} catch {
		return { ok: false, retryable: false, errorCode: "recipient_blocked_non_production" };
	}
	const apiKey = process.env.RESEND_API_KEY;
	if (!apiKey) {
		return { ok: false, retryable: false, errorCode: "invalid_config" };
	}
	const resend = new Resend(apiKey);
	try {
		const { data, error } = await resend.emails.send(
			{
				from: input.from,
				to: [input.to],
				subject: input.subject,
				...(input.react ? { react: input.react } : { text: input.text ?? "" }),
			},
			{ idempotencyKey: input.idempotencyKey }
		);
		if (error) {
			const name = (error as { name?: string }).name ?? "unknown_error";
			if (TERMINAL_ERROR_CODES[name]) {
				return { ok: false, retryable: false, errorCode: TERMINAL_ERROR_CODES[name] };
			}
			if (RETRYABLE_ERROR_NAMES.has(name)) {
				return { ok: false, retryable: true, errorCode: name };
			}
			// Unknown provider error: retry within the attempt budget.
			return { ok: false, retryable: true, errorCode: `provider_${name}` };
		}
		if (!data?.id) {
			return { ok: false, retryable: true, errorCode: "provider_no_id" };
		}
		return { ok: true, providerId: data.id };
	} catch {
		// Network/transport failure.
		return { ok: false, retryable: true, errorCode: "network_error" };
	}
}

export function ownerNotificationIdempotencyKey(inquiryId: string): string {
	return `owner-notification/${inquiryId}`;
}

export function technicalAlertIdempotencyKey(inquiryId: string): string {
	return `technical-alert/${inquiryId}`;
}
