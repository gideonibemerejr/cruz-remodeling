import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPool } from "@/lib/db";

// Full route-handler integration tests against a real Postgres schema.
// reCAPTCHA and the Workflow starter are mocked at their seams; everything
// else (validation, canonicalization, transaction, idempotency) is real.

vi.mock("@/lib/recaptcha", () => ({
	RECAPTCHA_ACTION: "submit_inquiry",
	verifyRecaptcha: vi.fn(async (token: string) => {
		if (token === "fail-token") return { outcome: "fail" as const };
		if (token === "unavailable-token")
			return { outcome: "unavailable" as const };
		return { outcome: "pass" as const };
	}),
}));

vi.mock("@/lib/notify/start", () => ({
	startOwnerNotification: vi.fn(async () => true),
}));

// next/server `after` has no request scope in tests; run callbacks inline.
vi.mock("next/server", () => ({
	after: (fn: () => unknown) => void fn(),
}));

import { POST } from "./route";

const validBody = {
	form: {
		firstName: "Test",
		email: "test@example.com",
		projectType: "Kitchen Remodel",
		message: "Synthetic route-test message.",
	},
	recaptchaToken: "good-token",
};

let ipCounter = 0;
function request(input: {
	body?: unknown;
	rawBody?: string;
	key?: string | null;
	contentType?: string;
	ip?: string;
}): Request {
	ipCounter += 1;
	const headers: Record<string, string> = {
		"content-type": input.contentType ?? "application/json",
		// Unique IP per request by default so the in-memory rate limiter
		// never interferes across tests.
		"x-real-ip": input.ip ?? `10.0.${Math.floor(ipCounter / 250)}.${ipCounter % 250}`,
	};
	if (input.key !== null) {
		headers["idempotency-key"] = input.key ?? "k".repeat(40);
	}
	return new Request("http://localhost/api/inquiries", {
		method: "POST",
		headers,
		body: input.rawBody ?? JSON.stringify(input.body ?? validBody),
	});
}

beforeEach(async () => {
	await getPool().query("TRUNCATE inquiries CASCADE");
});

describe("POST /api/inquiries", () => {
	it("accepts a valid inquiry with 202 and duplicate:false", async () => {
		const res = await POST(request({ key: "a".repeat(40) }));
		expect(res.status).toBe(202);
		const body = await res.json();
		expect(body.duplicate).toBe(false);
		expect(body.inquiryId).toMatch(/^[0-9a-f-]{36}$/);
		expect(typeof body.acceptedAt).toBe("string");
	});

	it("returns 202 duplicate:true for a retry with same key and payload, without a second row", async () => {
		const first = await POST(request({ key: "b".repeat(40) }));
		const firstBody = await first.json();
		const retry = await POST(request({ key: "b".repeat(40) }));
		expect(retry.status).toBe(202);
		const retryBody = await retry.json();
		expect(retryBody.duplicate).toBe(true);
		expect(retryBody.inquiryId).toBe(firstBody.inquiryId);
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		expect(rows[0].n).toBe(1);
	});

	it("returns 409 for same key with different payload", async () => {
		await POST(request({ key: "c".repeat(40) }));
		const changed = await POST(
			request({
				key: "c".repeat(40),
				body: {
					...validBody,
					form: { ...validBody.form, message: "Changed content." },
				},
			})
		);
		expect(changed.status).toBe(409);
	});

	it("rejects non-JSON content type, malformed JSON, and oversized bodies with 400", async () => {
		expect(
			(await POST(request({ contentType: "text/plain" }))).status
		).toBe(400);
		expect((await POST(request({ rawBody: "{not json" }))).status).toBe(400);
		expect(
			(await POST(request({ rawBody: `{"pad":"${"x".repeat(40_000)}"}` })))
				.status
		).toBe(400);
	});

	it("rejects a missing or malformed Idempotency-Key with 400", async () => {
		expect((await POST(request({ key: null }))).status).toBe(400);
		expect((await POST(request({ key: "too-short" }))).status).toBe(400);
	});

	it("returns 422 for invalid fields and writes nothing", async () => {
		const res = await POST(
			request({
				body: {
					...validBody,
					form: { ...validBody.form, email: "", phone: "" },
				},
			})
		);
		expect(res.status).toBe(422);
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		expect(rows[0].n).toBe(0);
	});

	it("returns 429 when reCAPTCHA fails and 503 when verification is unavailable", async () => {
		const failed = await POST(
			request({ body: { ...validBody, recaptchaToken: "fail-token" } })
		);
		expect(failed.status).toBe(429);
		const unavailable = await POST(
			request({ body: { ...validBody, recaptchaToken: "unavailable-token" } })
		);
		expect(unavailable.status).toBe(503);
		const { rows } = await getPool().query(
			"SELECT count(*)::int AS n FROM inquiries"
		);
		expect(rows[0].n).toBe(0);
	});

	it("rate limits repeated requests from one IP with 429", async () => {
		let lastStatus = 0;
		for (let i = 0; i < 6; i++) {
			const res = await POST(
				request({ ip: "203.0.113.7", key: `${"d".repeat(39)}${i}` })
			);
			lastStatus = res.status;
		}
		expect(lastStatus).toBe(429);
	});

	it("stores sanitized acquisition and ignores unknown query tokens", async () => {
		const res = await POST(
			request({
				key: "e".repeat(40),
				body: {
					...validBody,
					acquisition: {
						source: "google",
						medium: "cpc",
						campaign: "<img src=x>",
						landingPath: "/",
						referrerOrigin: "https://www.google.com",
					},
				},
			})
		);
		expect(res.status).toBe(202);
		const { rows } = await getPool().query(
			"SELECT source, medium, campaign, referrer_origin FROM inquiries"
		);
		expect(rows[0]).toEqual({
			source: "google",
			medium: "cpc",
			campaign: "unknown",
			referrer_origin: "https://www.google.com",
		});
	});
});
