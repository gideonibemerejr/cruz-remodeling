import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPool } from "@/lib/db";

process.env.CRON_SECRET = "test-cron-secret";

vi.mock("@/lib/notify/start", () => ({
	startOwnerNotification: vi.fn(async () => true),
}));

import { GET as sweep } from "./sweep/route";
import { GET as retention } from "./retention/route";
import { startOwnerNotification } from "@/lib/notify/start";
import { hashSubmissionKey, requestDigest } from "@/lib/inquiries/canonical";
import type { NormalizedInquiry } from "@/lib/inquiries/canonical";
import { acceptInquiry } from "@/lib/inquiries/store";

function cronRequest(path: string, auth?: string): Request {
	return new Request(`http://localhost/api/cron/${path}`, {
		headers: auth ? { authorization: auth } : {},
	});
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
	message: "Synthetic cron-test message.",
};

beforeEach(async () => {
	vi.mocked(startOwnerNotification).mockClear();
	await getPool().query("TRUNCATE inquiries CASCADE");
});

describe("cron route protection", () => {
	it("rejects missing or wrong bearer tokens with 401", async () => {
		expect((await sweep(cronRequest("sweep"))).status).toBe(401);
		expect(
			(await sweep(cronRequest("sweep", "Bearer wrong"))).status
		).toBe(401);
		expect((await retention(cronRequest("retention"))).status).toBe(401);
	});
});

describe("sweep", () => {
	it("starts workflows only for aged pending inquiries and reports counts without PII", async () => {
		const result = await acceptInquiry({
			submissionKeyHash: hashSubmissionKey("cron-1"),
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
		await getPool().query(
			"UPDATE inquiries SET accepted_at = now() - interval '6 minutes'"
		);
		const res = await sweep(
			cronRequest("sweep", "Bearer test-cron-secret")
		);
		expect(res.status).toBe(200);
		const body = await res.json();
		expect(body).toEqual({ scanned: 1, started: 1 });
		expect(vi.mocked(startOwnerNotification)).toHaveBeenCalledWith(
			result.inquiryId,
			"sweep"
		);
		// Output contains ids/counters only — never contact fields.
		expect(JSON.stringify(body)).not.toContain("test@example.com");
	});
});

describe("retention", () => {
	it("deletes only expired inquiries", async () => {
		await acceptInquiry({
			submissionKeyHash: hashSubmissionKey("cron-2"),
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
		const fresh = await retention(
			cronRequest("retention", "Bearer test-cron-secret")
		);
		expect(await fresh.json()).toEqual({ deleted: 0 });
		await getPool().query(
			"UPDATE inquiries SET delete_after = now() - interval '1 hour'"
		);
		const expired = await retention(
			cronRequest("retention", "Bearer test-cron-secret")
		);
		expect(await expired.json()).toEqual({ deleted: 1 });
	});
});
