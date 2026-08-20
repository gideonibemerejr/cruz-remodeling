// Strict reCAPTCHA v3 predicate (dossier section 15): the request passes only
// when the provider verifies the token, the action matches, and the score
// clears the threshold. Anything else is treated as abuse.

export const RECAPTCHA_ACTION = "submit_inquiry";
const MIN_SCORE = 0.5;

export type RecaptchaResult =
	| { outcome: "pass" }
	| { outcome: "fail" }
	| { outcome: "unavailable" };

export async function verifyRecaptcha(token: string): Promise<RecaptchaResult> {
	const secret = process.env.RECAPTCHA_SECRET_KEY;
	if (!secret) return { outcome: "unavailable" };
	try {
		const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ secret, response: token }).toString(),
		});
		if (!res.ok) return { outcome: "unavailable" };
		const data = (await res.json()) as {
			success?: boolean;
			score?: number;
			action?: string;
		};
		if (
			data.success === true &&
			typeof data.score === "number" &&
			data.score >= MIN_SCORE &&
			data.action === RECAPTCHA_ACTION
		) {
			return { outcome: "pass" };
		}
		return { outcome: "fail" };
	} catch {
		return { outcome: "unavailable" };
	}
}
