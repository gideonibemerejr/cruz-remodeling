import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { getPool } from "@/lib/db";
import { hashSubmissionKey, requestDigest } from "./canonical";
import type { NormalizedInquiry } from "./canonical";
import {
	acceptInquiry,
	advanceFromWebhook,
	claimForSending,
	deleteExpiredInquiries,
	findMissingStarts,
	markProviderAccepted,
	markTerminalFailed,
	markWorkflowStarted,
	recordNotificationAttempt,
} from "./store";

// Integration tests against a real Postgres schema (db/migrations applied).
// Run with DATABASE_URL pointing at a disposable local test database.

if (!process.env.DATABASE_URL) {
	throw new Error(
		"store.integration.test.ts requires DATABASE_URL (local test database)"
	);
}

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
	message: "Synthetic integration-test message.",
};

const acquisition = {
	source: "direct",
	medium: "unknown",
	campaign: "unknown",
	landingPath: "/",
	referrerOrigin: "direct",
	capturedAt: undefined,
};

let keyCounter = 0;
function freshKey(): string {
	keyCounter += 1;
	return hashSubmissionKey(`test-key-${keyCounter}-${process.pid}`);
}

async function accept(overrides?: Partial<NormalizedInquiry>, keyHash?: string) {
	const payload = { ...inquiry, ...overrides };
	return acceptInquiry({
		submissionKeyHash: keyHash ?? freshKey(),
		requestDigest: requestDigest(payload),
		inquiry: payload,
		acquisition,
	});
}

beforeEach(async () => {
	await getPool().query("TRUNCATE inquiries CASCADE");
});

afterAll(async () => {
	await getPool().end();
});

describe("acceptInquiry", () => {
	it("inserts exactly one inquiry plus one accepted event", async () => {
		const result = await accept();
		expect(result.outcome).toBe("accepted");
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		expect(rows[0].n).toBe(1);
		const events = await getPool().query(
			"SELECT event_type, actor, metadata FROM inquiry_events"
		);
		expect(events.rowCount).toBe(1);
		expect(events.rows[0].event_type).toBe("inquiry_accepted");
		expect(events.rows[0].actor).toBe("api");
		// Redacted metadata only: no contact PII, no message.
		expect(JSON.stringify(events.rows[0].metadata)).not.toContain(
			"test@example.com"
		);
		expect(JSON.stringify(events.rows[0].metadata)).not.toContain(
			"Synthetic"
		);
	});

	it("returns duplicate for same key + same digest without a second row or event", async () => {
		const key = freshKey();
		const first = await accept(undefined, key);
		const second = await accept(undefined, key);
		expect(second.outcome).toBe("duplicate");
		if (first.outcome !== "conflict" && second.outcome !== "conflict") {
			expect(second.inquiryId).toBe(first.inquiryId);
			expect(second.acceptedAt).toBe(first.acceptedAt);
		}
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		expect(rows[0].n).toBe(1);
		const events = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiry_events WHERE event_type = 'inquiry_accepted'"
		);
		expect(events.rows[0].n).toBe(1);
	});

	it("returns conflict for same key + different digest", async () => {
		const key = freshKey();
		await accept(undefined, key);
		const changed = await accept({ message: "Changed content." }, key);
		expect(changed.outcome).toBe("conflict");
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		expect(rows[0].n).toBe(1);
	});

	it("stores only the key hash, never anything resembling a raw browser key", async () => {
		const result = await accept();
		expect(result.outcome).toBe("accepted");
		const { rows } = await getPool().query(
			"SELECT submission_key_hash FROM inquiries"
		);
		expect(rows[0].submission_key_hash).toMatch(/^[0-9a-f]{64}$/);
	});

	it("sets delete_after 180 days out and defaults acquisition columns", async () => {
		await accept();
		const { rows } = await getPool().query(
			`SELECT source, medium, campaign, landing_path, referrer_origin,
			        (delete_after::date - accepted_at::date) AS retention_days
			 FROM inquiries`
		);
		expect(rows[0].source).toBe("direct");
		expect(rows[0].medium).toBe("unknown");
		expect(rows[0].landing_path).toBe("/");
		expect(rows[0].retention_days).toBe(180);
	});
});

describe("delivery claim and state machine", () => {
	async function acceptedId(): Promise<string> {
		const result = await accept();
		if (result.outcome === "conflict") throw new Error("unexpected conflict");
		return result.inquiryId;
	}

	it("claims pending -> sending for one run; a second run abstains; same run re-reads", async () => {
		const id = await acceptedId();
		const first = await claimForSending(id, "run-a");
		expect(first?.id).toBe(id);
		expect(await claimForSending(id, "run-b")).toBeNull();
		const reread = await claimForSending(id, "run-a");
		expect(reread?.id).toBe(id);
	});

	it("advances to provider_accepted and records the provider id", async () => {
		const id = await acceptedId();
		await claimForSending(id, "run-a");
		await recordNotificationAttempt(id, 1, { ok: true });
		await markProviderAccepted(id, "resend-email-1");
		const { rows } = await getPool().query(
			"SELECT notification_status, resend_email_id, notification_attempts FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("provider_accepted");
		expect(rows[0].resend_email_id).toBe("resend-email-1");
		expect(rows[0].notification_attempts).toBe(1);
	});

	it("marks terminal_failed from eligible states but never from delivered", async () => {
		const id = await acceptedId();
		await claimForSending(id, "run-a");
		await markProviderAccepted(id, "resend-email-2");
		await advanceFromWebhook({
			resendEmailId: "resend-email-2",
			providerEventId: "evt-delivered-1",
			kind: "delivered",
			occurredAt: new Date(),
		});
		const changed = await markTerminalFailed(id, "workflow", "late_error");
		expect(changed).toBe(false);
		const { rows } = await getPool().query(
			"SELECT notification_status FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("delivered");
	});
});

describe("webhook advancement", () => {
	async function providerAcceptedId(emailId: string): Promise<string> {
		const result = await accept();
		if (result.outcome === "conflict") throw new Error("unexpected conflict");
		await claimForSending(result.inquiryId, "run-a");
		await markProviderAccepted(result.inquiryId, emailId);
		return result.inquiryId;
	}

	it("ignores events for unknown provider email ids", async () => {
		const result = await advanceFromWebhook({
			resendEmailId: "unknown-email",
			providerEventId: "evt-x",
			kind: "delivered",
			occurredAt: null,
		});
		expect(result).toEqual({ handled: false, reason: "unknown_email" });
	});

	it("dedupes by provider event id", async () => {
		await providerAcceptedId("email-dedupe");
		const first = await advanceFromWebhook({
			resendEmailId: "email-dedupe",
			providerEventId: "evt-same",
			kind: "delivered",
			occurredAt: null,
		});
		const second = await advanceFromWebhook({
			resendEmailId: "email-dedupe",
			providerEventId: "evt-same",
			kind: "delivered",
			occurredAt: null,
		});
		expect(first.handled).toBe(true);
		expect(second).toEqual({ handled: false, reason: "duplicate_event" });
	});

	it("never regresses delivered on an out-of-order delayed/bounce event", async () => {
		const id = await providerAcceptedId("email-order");
		await advanceFromWebhook({
			resendEmailId: "email-order",
			providerEventId: "evt-1",
			kind: "delivered",
			occurredAt: null,
		});
		const late = await advanceFromWebhook({
			resendEmailId: "email-order",
			providerEventId: "evt-2",
			kind: "bounced",
			occurredAt: null,
			reasonCode: "hard/general",
		});
		expect(late.handled).toBe(true);
		expect(late.handled && late.becameTerminal).toBe(false);
		const { rows } = await getPool().query(
			"SELECT notification_status FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("delivered");
	});

	it("bounce advances provider_accepted to terminal_failed and reports it", async () => {
		const id = await providerAcceptedId("email-bounce");
		const result = await advanceFromWebhook({
			resendEmailId: "email-bounce",
			providerEventId: "evt-bounce",
			kind: "bounced",
			occurredAt: null,
			reasonCode: "hard/general",
		});
		expect(result.handled && result.becameTerminal).toBe(true);
		const { rows } = await getPool().query(
			"SELECT notification_status, last_notification_error_code FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("terminal_failed");
		expect(rows[0].last_notification_error_code).toBe("hard/general");
	});

	it("delivery_delayed records a receipt without changing state", async () => {
		const id = await providerAcceptedId("email-delay");
		const result = await advanceFromWebhook({
			resendEmailId: "email-delay",
			providerEventId: "evt-delay",
			kind: "delivery_delayed",
			occurredAt: null,
		});
		expect(result.handled).toBe(true);
		const { rows } = await getPool().query(
			"SELECT notification_status FROM inquiries WHERE id = $1",
			[id]
		);
		expect(rows[0].notification_status).toBe("provider_accepted");
	});
});

describe("missing-start sweep query", () => {
	it("finds only inquiries pending >5 minutes with no workflow start", async () => {
		const fresh = await accept();
		if (fresh.outcome === "conflict") throw new Error("unexpected conflict");
		expect(await findMissingStarts()).toEqual([]);

		// Age the inquiry past the five-minute threshold.
		await getPool().query(
			"UPDATE inquiries SET accepted_at = now() - interval '6 minutes' WHERE id = $1",
			[fresh.inquiryId]
		);
		expect(await findMissingStarts()).toEqual([fresh.inquiryId]);

		// A started inquiry is no longer a missing start.
		await markWorkflowStarted(fresh.inquiryId, "run-swept", "sweep");
		expect(await findMissingStarts()).toEqual([]);
	});
});

describe("retention", () => {
	it("deletes expired inquiries and cascades their events", async () => {
		const result = await accept();
		if (result.outcome === "conflict") throw new Error("unexpected conflict");
		await getPool().query(
			"UPDATE inquiries SET delete_after = now() - interval '1 day' WHERE id = $1",
			[result.inquiryId]
		);
		const deleted = await deleteExpiredInquiries();
		expect(deleted).toBe(1);
		const inquiries = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		const events = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiry_events"
		);
		expect(inquiries.rows[0].n).toBe(0);
		expect(events.rows[0].n).toBe(0);
	});

	it("keeps unexpired inquiries", async () => {
		await accept();
		expect(await deleteExpiredInquiries()).toBe(0);
	});
});
