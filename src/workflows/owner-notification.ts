import { sleep, getWorkflowMetadata } from "workflow";
import * as React from "react";
import {
	claimForSending,
	markProviderAccepted,
	markTerminalFailed,
	recordAbstained,
	recordNotificationAttempt,
	type ClaimedInquiry,
} from "@/lib/inquiries/store";
import {
	ownerNotificationIdempotencyKey,
	sendMail,
	type SendOutcome,
} from "@/lib/mail/resend";
import { sendTechnicalAlert } from "@/lib/notify/technical-alert";
import OwnerNotification from "@/components/templates/owner-notification";

// Owner notification runtime (dossier section 11). Workflow is the ONLY
// delivery retry engine: at most four attempts — immediate, then after about
// 1, 5, and 30 minutes. Input is the inquiry ID only; PII is fetched after
// the atomic claim and never appears in workflow arguments.

const RETRY_DELAYS = ["1m", "5m", "30m"] as const;
const MAX_ATTEMPTS = RETRY_DELAYS.length + 1;

async function claimInquiry(
	inquiryId: string,
	runId: string
): Promise<ClaimedInquiry | null> {
	"use step";
	const claimed = await claimForSending(inquiryId, runId);
	if (!claimed) {
		await recordAbstained(inquiryId, runId);
	}
	return claimed;
}

type AttemptResult = {
	status: "sent" | "retry" | "terminal";
	errorCode?: string;
};

async function attemptSend(
	inquiryId: string,
	runId: string,
	attemptNumber: number
): Promise<AttemptResult> {
	"use step";
	// Re-claim (same run id) to re-read current state; provider-safe because
	// the Resend idempotency key is stable per inquiry.
	const inquiry = await claimForSending(inquiryId, runId);
	if (!inquiry) {
		return { status: "terminal", errorCode: "claim_lost" };
	}
	if (inquiry.notificationAttempts >= MAX_ATTEMPTS) {
		return { status: "terminal", errorCode: "attempts_exhausted" };
	}

	const to = process.env.LEAD_NOTIFICATION_TO;
	const from = process.env.LEAD_NOTIFICATION_FROM;
	if (!to || !from) {
		await recordNotificationAttempt(inquiryId, attemptNumber, {
			ok: false,
			errorCode: "invalid_config",
		});
		return { status: "terminal", errorCode: "invalid_config" };
	}

	const outcome: SendOutcome = await sendMail({
		to,
		from,
		subject: `New project inquiry — ${inquiry.projectType}`,
		react: React.createElement(OwnerNotification, {
			firstName: inquiry.firstName,
			lastName: inquiry.lastName,
			email: inquiry.email,
			phoneE164: inquiry.phoneE164,
			projectType: inquiry.projectType,
			rooms: inquiry.rooms,
			squareFootage: inquiry.squareFootage,
			timeline: inquiry.timeline,
			budgetRange: inquiry.budgetRange,
			message: inquiry.message,
			acceptedAt: inquiry.acceptedAt,
		}),
		idempotencyKey: ownerNotificationIdempotencyKey(inquiryId),
	});

	await recordNotificationAttempt(inquiryId, attemptNumber, {
		ok: outcome.ok,
		errorCode: outcome.ok ? null : outcome.errorCode,
	});

	if (outcome.ok) {
		await markProviderAccepted(inquiryId, outcome.providerId);
		return { status: "sent" };
	}
	if (!outcome.retryable) {
		return { status: "terminal", errorCode: outcome.errorCode };
	}
	if (attemptNumber >= MAX_ATTEMPTS) {
		return { status: "terminal", errorCode: "attempts_exhausted" };
	}
	return { status: "retry", errorCode: outcome.errorCode };
}

async function finalizeTerminal(
	inquiryId: string,
	errorCode: string
): Promise<void> {
	"use step";
	const becameTerminal = await markTerminalFailed(
		inquiryId,
		"workflow",
		errorCode
	);
	if (!becameTerminal) return;
	await sendTechnicalAlert(inquiryId, errorCode);
}

export async function ownerNotificationWorkflow(inquiryId: string) {
	"use workflow";
	const { workflowRunId } = getWorkflowMetadata();

	const claimed = await claimInquiry(inquiryId, workflowRunId);
	if (!claimed) return { outcome: "abstained" as const };

	let attemptNumber = claimed.notificationAttempts + 1;
	// Attempt schedule: immediate, then ~1m, ~5m, ~30m (D-027).
	while (attemptNumber <= MAX_ATTEMPTS) {
		const result = await attemptSend(inquiryId, workflowRunId, attemptNumber);
		if (result.status === "sent") {
			return { outcome: "provider_accepted" as const };
		}
		if (result.status === "terminal") {
			await finalizeTerminal(inquiryId, result.errorCode ?? "unknown");
			return { outcome: "terminal_failed" as const };
		}
		if (attemptNumber >= MAX_ATTEMPTS) break;
		await sleep(RETRY_DELAYS[attemptNumber - 1]);
		attemptNumber += 1;
	}

	await finalizeTerminal(inquiryId, "attempts_exhausted");
	return { outcome: "terminal_failed" as const };
}
