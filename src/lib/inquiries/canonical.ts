import { createHash } from "node:crypto";
import { normalizePhoneE164, type InquiryFormParsed } from "./schema";

// Server-side canonicalization (dossier section 10, step 5). The digest covers
// the normalized business payload only, so an identical retry matches even if
// transport details differ.

export type NormalizedInquiry = {
	firstName: string;
	lastName: string | null;
	email: string | null;
	phoneE164: string | null;
	projectType: string;
	rooms: string | null;
	squareFootage: string | null;
	timeline: string | null;
	budgetRange: string | null;
	message: string;
};

export function normalizeInquiry(form: InquiryFormParsed): NormalizedInquiry {
	return {
		firstName: form.firstName,
		lastName: form.lastName ?? null,
		email: form.email ? form.email.toLowerCase() : null,
		phoneE164: form.phone ? normalizePhoneE164(form.phone) : null,
		projectType: form.projectType,
		rooms: form.rooms ?? null,
		squareFootage: form.squareFootage ?? null,
		timeline: form.timeline ?? null,
		budgetRange: form.budgetRange ?? null,
		message: form.message,
	};
}

export function requestDigest(normalized: NormalizedInquiry): string {
	// Key order is fixed by explicit construction below, so JSON is stable.
	const canonical = JSON.stringify({
		firstName: normalized.firstName,
		lastName: normalized.lastName,
		email: normalized.email,
		phoneE164: normalized.phoneE164,
		projectType: normalized.projectType,
		rooms: normalized.rooms,
		squareFootage: normalized.squareFootage,
		timeline: normalized.timeline,
		budgetRange: normalized.budgetRange,
		message: normalized.message,
	});
	return createHash("sha256").update(canonical, "utf8").digest("hex");
}

/** Hashes the browser-generated submission key; the raw key is never stored. */
export function hashSubmissionKey(rawKey: string): string {
	return createHash("sha256")
		.update(`cruz-inquiry:${rawKey}`, "utf8")
		.digest("hex");
}

/** Idempotency-Key header format: 32+ chars of URL-safe randomness. */
export function isValidSubmissionKey(rawKey: string): boolean {
	return /^[A-Za-z0-9_-]{32,128}$/.test(rawKey);
}
