import { Webhook } from "svix";
import { advanceFromWebhook } from "@/lib/inquiries/store";
import { sendTechnicalAlert } from "@/lib/notify/technical-alert";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const preferredRegion = "cle1";

// Signed Resend delivery webhook (dossier section 11). Verifies the svix
// signature against the raw body (stale/invalid requests rejected), dedupes
// by svix-id, and maps provider states into the monotonic domain machine.
// 2xx is returned only after recording; failures return retryable 5xx.
// The full payload and recipient address are never logged or stored.

const EVENT_KIND: Record<
	string,
	"delivered" | "delivery_delayed" | "bounced" | "failed" | "suppressed"
> = {
	"email.delivered": "delivered",
	"email.delivery_delayed": "delivery_delayed",
	"email.bounced": "bounced",
	"email.failed": "failed",
	"email.suppressed": "suppressed",
};

type ResendWebhookPayload = {
	type?: string;
	created_at?: string;
	data?: {
		email_id?: string;
		bounce?: { type?: string; subType?: string };
		failed?: { reason?: string };
	};
};

export async function POST(req: Request) {
	const secret = process.env.RESEND_WEBHOOK_SECRET;
	if (!secret) {
		return new Response("Webhook not configured", { status: 500 });
	}

	const rawBody = await req.text();
	const headers = {
		"svix-id": req.headers.get("svix-id") ?? "",
		"svix-timestamp": req.headers.get("svix-timestamp") ?? "",
		"svix-signature": req.headers.get("svix-signature") ?? "",
	};

	let payload: ResendWebhookPayload;
	try {
		payload = new Webhook(secret).verify(rawBody, headers) as ResendWebhookPayload;
	} catch {
		return new Response("Invalid signature", { status: 401 });
	}

	const kind = payload.type ? EVENT_KIND[payload.type] : undefined;
	const emailId = payload.data?.email_id;
	if (!kind || !emailId) {
		// Verified but unsubscribed/unknown type: acknowledge without recording.
		return new Response(null, { status: 204 });
	}

	const reasonCode =
		kind === "bounced"
			? [payload.data?.bounce?.type, payload.data?.bounce?.subType]
					.filter(Boolean)
					.join("/") || "bounced"
			: kind === "failed"
				? (payload.data?.failed?.reason ?? "failed").slice(0, 120)
				: kind;

	try {
		const result = await advanceFromWebhook({
			resendEmailId: emailId,
			providerEventId: headers["svix-id"],
			kind,
			occurredAt: payload.created_at ? new Date(payload.created_at) : null,
			reasonCode,
		});
		if (result.handled && result.becameTerminal) {
			await sendTechnicalAlert(result.inquiryId, reasonCode);
		}
		return Response.json({ received: true }, { status: 200 });
	} catch {
		// Recording failed: ask the provider to retry.
		return new Response("Temporarily unavailable", { status: 503 });
	}
}
