import { describe, expect, it } from "vitest";
import {
	hashSubmissionKey,
	isValidSubmissionKey,
	normalizeInquiry,
	requestDigest,
	type NormalizedInquiry,
} from "./canonical";
import { inquiryFormSchema } from "./schema";

const base: NormalizedInquiry = {
	firstName: "Test",
	lastName: null,
	email: "test@example.com",
	phoneE164: null,
	projectType: "Kitchen Remodel",
	rooms: null,
	squareFootage: null,
	timeline: null,
	budgetRange: null,
	message: "Synthetic test message.",
};

describe("requestDigest", () => {
	it("is stable for identical payloads", () => {
		expect(requestDigest(base)).toBe(requestDigest({ ...base }));
	});

	it("changes when any business field changes", () => {
		expect(requestDigest({ ...base, message: "Different." })).not.toBe(
			requestDigest(base)
		);
		expect(requestDigest({ ...base, projectType: "Bathroom Remodel" })).not.toBe(
			requestDigest(base)
		);
	});
});

describe("normalizeInquiry", () => {
	it("lowercases email and normalizes phone to E.164", () => {
		const parsed = inquiryFormSchema.parse({
			firstName: "Test",
			email: "Mixed.Case@Example.COM",
			phone: "(281) 727-8247",
			projectType: "Other",
			message: "Synthetic.",
		});
		const normalized = normalizeInquiry(parsed);
		expect(normalized.email).toBe("mixed.case@example.com");
		expect(normalized.phoneE164).toBe("+12817278247");
	});
});

describe("submission keys", () => {
	it("accepts 32-128 char URL-safe keys and rejects others", () => {
		expect(isValidSubmissionKey("a".repeat(32))).toBe(true);
		expect(isValidSubmissionKey("a".repeat(31))).toBe(false);
		expect(isValidSubmissionKey("a".repeat(129))).toBe(false);
		expect(isValidSubmissionKey("bad key with spaces".padEnd(40, "x"))).toBe(
			false
		);
	});

	it("hashes the key so the raw value is never stored", () => {
		const raw = "k".repeat(40);
		const hash = hashSubmissionKey(raw);
		expect(hash).toMatch(/^[0-9a-f]{64}$/);
		expect(hash).not.toContain(raw);
		expect(hashSubmissionKey(raw)).toBe(hash);
	});
});
