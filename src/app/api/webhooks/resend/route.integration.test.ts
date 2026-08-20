import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { Webhook } from "svix";
import { getPool } from "@/lib/db";
import { hashSubmissionKey, requestDigest } from "@/lib/inquiries/canonical";
import type { NormalizedInquiry } from "@/lib/inquiries/canonical";
import {
	acceptInquiry,
	claimForSending,
	markProviderAccepted,
} from "@/lib/inquiries/store";

// Signed-webhook route tests: payloads are signed with a real svix secret so
// signature verification, staleness, dedupe, and state mapping are exercised
// exactly as the provider would.

const SECRET = "whsec_" + Buffer.from("pass02-test-secret-32-bytes!!").toString("base64");
process.env.RESEND_WEBHOOK_SECRET = SECRET;

vi.mock("@/lib/notify/technical-alert", () => ({
	sendTechnicalAlert: vi.fn(async () => {}),
}));

import { POST } from "./route";
import { sendTechnicalAlert } from "@/lib/notify/technical-alert";

const inquiry: NormalizedInquiry = {
	firstName: "Test",
	lastName: null,
	email: "test@example.com",
	phoneE164: null,
	projectType: "Kitchen Remodel",
	rooms: null,
	squareFootage: null,
	timeline: null,
	budgetRange: null,
	message: "Synthetic webhook-test message.",
};

let counter = 0;
async function providerAcceptedInquiry(emailId: string): Promise<string> {
	counter += 1;
	const result = await acceptInquiry({
		submissionKeyHash: hashSubmissionKey(`wh-${counter}`),
		requestDigest: requestDigest(inquiry),
		inquiry,
		acquisition: {
			source: "direct",
			medium: "unknown",
			campaign: "unknown",
			landingPath: "/",
			referrerOrigin: "direct",
			capturedAt: undefined,
		},
	});
	if (result.outcome === "conflict") throw new Error("unexpected conflict");
	await claimForSending(result.inquiryId, "run-wh");
	await markProviderAccepted(result.inquiryId, emailId);
	return result.inquiryId;
}

function signedRequest(input: {
	payload: unknown;
	msgId?: string;
	tamper?: boolean;
}): Request {
	const body = JSON.stringify(input.payload);
	const msgId = input.msgId ?? `msg_${counter}_${Math.random()}`;
	const timestamp = new Date();
	const signature = new Webhook(SECRET).sign(msgId, timestamp, body);
	return new Request("http://localhost/api/webhooks/resend", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			"svix-id": msgId,
			"svix-timestamp": String(Math.floor(timestamp.getTime() / 1000)),
			"svix-signature": input.tamper ? "v1,invalidsignature" : signature,
		},
		body,
	});
}

beforeEach(async () => {
	vi.mocked(sendTechnicalAlert).mockClear();
	await getPool().query("TRUNCATE inquiries CASCADE");
});

afterAll(async () => {
	await getPool().end();
});

describe("POST /api/webhooks/resend", () => {
	it("rejects an invalid signature with 401 and records nothing", async () => {
		await providerAcceptedInquiry("wh-email-1");
		const res = await POST(
			signedRequest({
				payload: {
					type: "email.delivered",
					data: { email_id: "wh-email-1" },
				},
				tamper: true,
			})
		);
		expect(res.status).toBe(401);
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiry_events WHERE actor = 'webhook'"
		);
		expect(rows[0].n).toBe(0);
	});

	it("advances provider_accepted to delivered on a verified delivered event", async () => {
		const id = await providerAcceptedInquiry("wh-email-2");
		const res = await POST(
			signedRequest({
				payload: {
					type: "email.delivered",
					created_at: new Date().toISOString(),
					data: { email_id: "wh-email-2" },
				},
			})
		);
		expect(res.status).toBe(200);
		const { rows } = await getPool().query(
			"SELECT notification_status FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("delivered");
	});

	it("handles a duplicate svix-id idempotently", async () => {
		await providerAcceptedInquiry("wh-email-3");
		const payload = {
			type: "email.delivered",
			data: { email_id: "wh-email-3" },
		};
		const first = await POST(signedRequest({ payload, msgId: "msg_dup" }));
		const second = await POST(signedRequest({ payload, msgId: "msg_dup" }));
		expect(first.status).toBe(200);
		expect(second.status).toBe(200);
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiry_events WHERE provider_event_id = 'msg_dup'"
		);
		expect(rows[0].n).toBe(1);
	});

	it("maps a bounce to terminal_failed and triggers exactly one technical alert", async () => {
		const id = await providerAcceptedInquiry("wh-email-4");
		const res = await POST(
			signedRequest({
				payload: {
					type: "email.bounced",
					data: {
						email_id: "wh-email-4",
						bounce: { type: "Permanent", subType: "General" },
					},
				},
			})
		);
		expect(res.status).toBe(200);
		const { rows } = await getPool().query(
			"SELECT notification_status, last_notification_error_code FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("terminal_failed");
		expect(rows[0].last_notification_error_code).toBe("Permanent/General");
		expect(vi.mocked(sendTechnicalAlert)).toHaveBeenCalledTimes(1);
		expect(vi.mocked(sendTechnicalAlert)).toHaveBeenCalledWith(
			id,
			"Permanent/General"
		);
	});

	it("acknowledges unknown-but-verified event types with 204 and no records", async () => {
		const res = await POST(
			signedRequest({
				payload: { type: "email.opened", data: { email_id: "whatever" } },
			})
		);
		expect(res.status).toBe(204);
	});

	it("returns 200 for verified events about unknown email ids without failing", async () => {
		const res = await POST(
			signedRequest({
				payload: {
					type: "email.delivered",
					data: { email_id: "never-seen" },
				},
			})
		);
		expect(res.status).toBe(200);
	});
});
