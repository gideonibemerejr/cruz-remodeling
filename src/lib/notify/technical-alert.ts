import {
	sendMail,
	technicalAlertIdempotencyKey,
} from "@/lib/mail/resend";
import { recordTechnicalAlert } from "@/lib/inquiries/store";
import { CODE_VERSION } from "@/lib/db";

// One no-PII technical escalation per terminally-failed inquiry (dossier
// section 11). This is an exception channel that also depends on Resend; if
// the provider is down entirely, the terminal receipt remains the evidence.
export async function sendTechnicalAlert(
	inquiryId: string,
	reasonCode: string
): Promise<void> {
	const alertTo = process.env.TECHNICAL_ALERT_TO;
	const from = process.env.LEAD_NOTIFICATION_FROM;
	await recordTechnicalAlert(inquiryId, "attempted", reasonCode);
	if (!alertTo || !from) return;
	const outcome = await sendMail({
		to: alertTo,
		from,
		subject: `Cruz site: owner notification failed (${reasonCode})`,
		text: [
			`Owner email delivery reached a terminal state.`,
			``,
			`Inquiry ID: ${inquiryId}`,
			`Reason code: ${reasonCode}`,
			`Code version: ${CODE_VERSION}`,
			``,
			`Recovery: open the inquiries table with the admin credential,`,
			`inspect inquiry_events for this ID, and contact the customer via the`,
			`stored contact fields. Delivery will NOT retry automatically.`,
		].join("\n"),
		idempotencyKey: technicalAlertIdempotencyKey(inquiryId),
	});
	if (outcome.ok) {
		await recordTechnicalAlert(inquiryId, "sent", reasonCode, outcome.providerId);
	}
}
