import { z } from "zod";
import libphonenumber from "google-libphonenumber";

// Shared client/server inquiry validation (dossier section 7).
// Required: first name, at least one of email or phone, project type, message.
// Optional qualifiers help Cruz prepare but cannot prevent contact.

export const PROJECT_TYPES = [
	"Kitchen Remodel",
	"Bathroom Remodel",
	"Living Room",
	"Bedroom",
	"Basement",
	"Attic",
	"Outdoor/Deck",
	"Full Home",
	"Other",
] as const;

export const ROOMS_OPTIONS = [
	"1 Room",
	"2-3 Rooms",
	"4-5 Rooms",
	"6+ Rooms",
	"Full House",
] as const;

export const SQUARE_FOOTAGE_OPTIONS = [
	"Under 500 sq ft",
	"500-1000 sq ft",
	"1000-2000 sq ft",
	"2000-3000 sq ft",
	"Over 3000 sq ft",
	"Not sure",
] as const;

export const TIMELINE_OPTIONS = [
	"ASAP",
	"Within 1 month",
	"1-3 months",
	"3-6 months",
	"6+ months",
	"Just exploring",
] as const;

export const BUDGET_RANGE_OPTIONS = [
	"Under $10,000",
	"$10,000 - $25,000",
	"$25,000 - $50,000",
	"$50,000 - $100,000",
	"$100,000 - $200,000",
	"Over $200,000",
	"Not sure",
] as const;

const phoneUtil = libphonenumber.PhoneNumberUtil.getInstance();
const PhoneNumberFormat = libphonenumber.PhoneNumberFormat;

/** Normalizes a US phone number to E.164, or returns null when invalid. */
export function normalizePhoneE164(input: string): string | null {
	const trimmed = input.trim();
	if (trimmed.length === 0 || trimmed.length > 32) return null;
	try {
		const parsed = phoneUtil.parse(trimmed, "US");
		if (!phoneUtil.isValidNumber(parsed)) return null;
		return phoneUtil.format(parsed, PhoneNumberFormat.E164);
	} catch {
		return null;
	}
}

const optionalTrimmed = (max: number) =>
	z
		.string()
		.trim()
		.max(max)
		.transform((v) => (v === "" ? undefined : v))
		.optional();

const optionalEnum = <T extends readonly [string, ...string[]]>(values: T) =>
	z
		.literal("")
		.transform(() => undefined)
		.or(z.enum(values))
		.optional();

export const inquiryFormSchema = z
	.object({
		firstName: z
			.string()
			.trim()
			.min(1, "Please enter your first name.")
			.max(80, "First name must be 80 characters or fewer."),
		lastName: optionalTrimmed(80),
		email: z
			.literal("")
			.transform(() => undefined)
			.or(z.email("Please enter a valid email address.").max(254))
			.optional(),
		phone: z
			.literal("")
			.transform(() => undefined)
			.or(
				z
					.string()
					.trim()
					.max(32, "Phone number is too long.")
					.refine((v) => normalizePhoneE164(v) !== null, {
						message:
							"Please enter a valid US phone number (e.g., 281-727-8247).",
					})
			)
			.optional(),
		projectType: z.enum(PROJECT_TYPES, {
			error: "Please choose a project type.",
		}),
		rooms: optionalEnum(ROOMS_OPTIONS),
		squareFootage: optionalEnum(SQUARE_FOOTAGE_OPTIONS),
		timeline: optionalEnum(TIMELINE_OPTIONS),
		budgetRange: optionalEnum(BUDGET_RANGE_OPTIONS),
		message: z
			.string()
			.trim()
			.min(1, "Please tell us a little about your project.")
			.max(2000, "Project details must be 2,000 characters or fewer."),
	})
	.refine((data) => data.email !== undefined || data.phone !== undefined, {
		message: "Please provide an email address or a phone number.",
		path: ["email"],
	});

export type InquiryFormValues = z.input<typeof inquiryFormSchema>;
export type InquiryFormParsed = z.output<typeof inquiryFormSchema>;

// First-touch acquisition context (dossier section 13). Frozen on first page
// load of the local form lifecycle; allowlisted and re-sanitized server-side.
const acquisitionToken = (max: number, fallback: string) =>
	z
		.string()
		.trim()
		.toLowerCase()
		.regex(/^[a-z0-9][a-z0-9._-]*$/)
		.max(max)
		.catch(fallback)
		.default(fallback);

export const acquisitionSchema = z.object({
	source: acquisitionToken(100, "direct"),
	medium: acquisitionToken(100, "unknown"),
	campaign: acquisitionToken(100, "unknown"),
	landingPath: z
		.string()
		.trim()
		.regex(/^\/[^?#]*$/)
		.max(255)
		.catch("/")
		.default("/"),
	referrerOrigin: z
		.string()
		.trim()
		.max(255)
		.regex(/^(direct|https?:\/\/[a-z0-9.-]+(:\d+)?)$/i)
		.catch("direct")
		.default("direct"),
	capturedAt: z.iso.datetime().optional().catch(undefined),
});

export type Acquisition = z.output<typeof acquisitionSchema>;

export const inquiryRequestSchema = z.object({
	form: inquiryFormSchema,
	acquisition: acquisitionSchema.default({
		source: "direct",
		medium: "unknown",
		campaign: "unknown",
		landingPath: "/",
		referrerOrigin: "direct",
	}),
	recaptchaToken: z.string().min(1).max(4096),
});

export type InquiryRequest = z.output<typeof inquiryRequestSchema>;
