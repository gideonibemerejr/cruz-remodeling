import { afterEach, describe, expect, it } from "vitest";
import {
	ownerNotificationIdempotencyKey,
	sendMail,
	technicalAlertIdempotencyKey,
} from "./resend";

const originalEnv = process.env.VERCEL_ENV;
const originalApiKey = process.env.RESEND_API_KEY;

afterEach(() => {
	process.env.VERCEL_ENV = originalEnv;
	if (originalApiKey === undefined) delete process.env.RESEND_API_KEY;
	else process.env.RESEND_API_KEY = originalApiKey;
});

describe("idempotency keys", () => {
	it("match the dossier's exact key formats", () => {
		expect(ownerNotificationIdempotencyKey("abc")).toBe(
			"owner-notification/abc"
		);
		expect(technicalAlertIdempotencyKey("abc")).toBe("technical-alert/abc");
	});
});

describe("preview/test recipient isolation", () => {
	it("refuses non-production sends to real mailboxes without calling the provider", async () => {
		process.env.VERCEL_ENV = "preview";
		const outcome = await sendMail({
			to: "cruzremodeling77@hotmail.com",
			from: "Cruz Remodeling Website <website@cruzremodelingtx.com>",
			subject: "must never send",
			text: "n/a",
			idempotencyKey: "test/blocked",
		});
		expect(outcome).toEqual({
			ok: false,
			retryable: false,
			errorCode: "recipient_blocked_non_production",
		});
	});

	it("allows Resend test recipients outside production", async () => {
		process.env.VERCEL_ENV = "preview";
		delete process.env.RESEND_API_KEY;
		// Passes the recipient guard, then fails on missing config — proving the
		// guard is recipient-based, not a blanket block.
		const outcome = await sendMail({
			to: "delivered@resend.dev",
			from: "Cruz Remodeling Website <website@cruzremodelingtx.com>",
			subject: "test",
			text: "n/a",
			idempotencyKey: "test/allowed",
		});
		expect(outcome).toEqual({
			ok: false,
			retryable: false,
			errorCode: "invalid_config",
		});
	});
});
