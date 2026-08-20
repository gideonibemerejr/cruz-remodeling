import { describe, expect, it } from "vitest";
import {
	acquisitionSchema,
	inquiryFormSchema,
	inquiryRequestSchema,
	normalizePhoneE164,
} from "./schema";

const validForm = {
	firstName: "Test",
	lastName: "",
	email: "test@example.com",
	phone: "",
	projectType: "Kitchen Remodel",
	rooms: "",
	squareFootage: "",
	timeline: "",
	budgetRange: "",
	message: "Synthetic test message.",
};

describe("inquiryFormSchema", () => {
	it("accepts a minimal valid form", () => {
		const parsed = inquiryFormSchema.parse(validForm);
		expect(parsed.firstName).toBe("Test");
		expect(parsed.email).toBe("test@example.com");
		expect(parsed.phone).toBeUndefined();
		expect(parsed.rooms).toBeUndefined();
	});

	it("requires first name", () => {
		expect(
			inquiryFormSchema.safeParse({ ...validForm, firstName: "  " }).success
		).toBe(false);
	});

	it("enforces the 80-char first name limit", () => {
		expect(
			inquiryFormSchema.safeParse({ ...validForm, firstName: "x".repeat(81) })
				.success
		).toBe(false);
		expect(
			inquiryFormSchema.safeParse({ ...validForm, firstName: "x".repeat(80) })
				.success
		).toBe(true);
	});

	it("requires at least one of email or phone", () => {
		expect(
			inquiryFormSchema.safeParse({ ...validForm, email: "", phone: "" })
				.success
		).toBe(false);
		expect(
			inquiryFormSchema.safeParse({
				...validForm,
				email: "",
				phone: "281-727-8247",
			}).success
		).toBe(true);
	});

	it("rejects an invalid email and an invalid phone", () => {
		expect(
			inquiryFormSchema.safeParse({ ...validForm, email: "not-an-email" })
				.success
		).toBe(false);
		expect(
			inquiryFormSchema.safeParse({ ...validForm, phone: "12345" }).success
		).toBe(false);
	});

	it("enforces the 2000-char message limit", () => {
		expect(
			inquiryFormSchema.safeParse({ ...validForm, message: "x".repeat(2001) })
				.success
		).toBe(false);
		expect(
			inquiryFormSchema.safeParse({ ...validForm, message: "x".repeat(2000) })
				.success
		).toBe(true);
	});

	it("allowlists project type and optional qualifiers", () => {
		expect(
			inquiryFormSchema.safeParse({ ...validForm, projectType: "Castle" })
				.success
		).toBe(false);
		expect(
			inquiryFormSchema.safeParse({ ...validForm, rooms: "99 Rooms" }).success
		).toBe(false);
		expect(
			inquiryFormSchema.safeParse({ ...validForm, budgetRange: "$1" }).success
		).toBe(false);
	});
});

describe("normalizePhoneE164", () => {
	it("normalizes common US formats", () => {
		expect(normalizePhoneE164("281-727-8247")).toBe("+12817278247");
		expect(normalizePhoneE164("(281) 727-8247")).toBe("+12817278247");
		expect(normalizePhoneE164("+1 281 727 8247")).toBe("+12817278247");
	});

	it("rejects invalid numbers and oversized input", () => {
		expect(normalizePhoneE164("12345")).toBeNull();
		expect(normalizePhoneE164("not a phone")).toBeNull();
		expect(normalizePhoneE164("1".repeat(33))).toBeNull();
	});
});

describe("acquisitionSchema", () => {
	it("keeps allowlisted utm tokens and normalizes case", () => {
		const parsed = acquisitionSchema.parse({
			source: "Google",
			medium: "cpc",
			campaign: "spring.launch",
			landingPath: "/",
			referrerOrigin: "https://www.google.com",
		});
		expect(parsed.source).toBe("google");
		expect(parsed.referrerOrigin).toBe("https://www.google.com");
	});

	it("falls back to documented defaults on hostile values", () => {
		const parsed = acquisitionSchema.parse({
			source: "<script>alert(1)</script>",
			medium: "a".repeat(500),
			campaign: "ok campaign with spaces",
			landingPath: "https://evil.example/path",
			referrerOrigin: "javascript:alert(1)",
		});
		expect(parsed.source).toBe("direct");
		expect(parsed.medium).toBe("unknown");
		expect(parsed.campaign).toBe("unknown");
		expect(parsed.landingPath).toBe("/");
		expect(parsed.referrerOrigin).toBe("direct");
	});

	it("defaults completely when absent from the request", () => {
		const parsed = inquiryRequestSchema.parse({
			form: validForm,
			recaptchaToken: "token",
		});
		expect(parsed.acquisition).toEqual({
			source: "direct",
			medium: "unknown",
			campaign: "unknown",
			landingPath: "/",
			referrerOrigin: "direct",
		});
	});

	it("has no fields for utm_term, utm_content, or click IDs", () => {
		const parsed = acquisitionSchema.parse({
			source: "google",
			term: "kitchen remodel houston",
			content: "ad-b",
			gclid: "abc123",
		});
		expect(parsed).not.toHaveProperty("term");
		expect(parsed).not.toHaveProperty("content");
		expect(parsed).not.toHaveProperty("gclid");
	});
});
