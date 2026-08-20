// Approved public business facts (dossier section 4; source: Cruz's Google Form
// intake response dated December 13, 2023 — the sole approved fact source for
// Pass 02). Do not add address, license, insurance, warranty, financing,
// years-in-business, response-time, price, rating, or availability claims.
export const BUSINESS = {
	publicName:
		process.env.BUSINESS_PUBLIC_NAME ?? "Cruz Remodeling Painting & More",
	market: "Residential Remodeling",
	slogan: "Making your vision a reality.",
	phoneDisplay: "281-727-8247",
	phoneE164: process.env.BUSINESS_PHONE_E164 ?? "+12817278247",
	emailPublic:
		process.env.BUSINESS_EMAIL_PUBLIC ?? "cruzremodeling77@hotmail.com",
	serviceAreas: [
		"Houston",
		"Galveston",
		"College Station",
		"Cypress",
		"Spring",
		"The Woodlands",
		"Tomball",
		"Livingston",
		"Sugar Land",
		"Richmond",
		"Katy",
		"Humble",
		"Pearland",
	],
	indoorServices: [
		"painting",
		"sheetrock",
		"flooring",
		"kitchen",
		"bathroom",
		"bedrooms",
		"carpentry",
	],
	outdoorServices: [
		"siding",
		"painting",
		"power washing",
		"patios",
		"porches",
		"fences",
		"gazebos",
	],
} as const;

export const TEL_HREF = `tel:${BUSINESS.phoneE164}`;
export const SMS_HREF = `sms:${BUSINESS.phoneE164}`;
export const MAILTO_HREF = `mailto:${BUSINESS.emailPublic}`;

export const SITE_URL =
	process.env.SITE_URL ?? "https://www.cruzremodelingtx.com";
