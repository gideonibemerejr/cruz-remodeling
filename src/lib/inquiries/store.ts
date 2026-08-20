import type { Pool, PoolClient } from "pg";
import { getPool, CODE_VERSION } from "@/lib/db";
import type { NormalizedInquiry } from "./canonical";
import type { Acquisition } from "./schema";

// Only the Postgres transaction determines customer acceptance (dossier
// section 8 invariants). Everything else observes this table.

export type NotificationStatus =
	| "pending"
	| "sending"
	| "provider_accepted"
	| "delivered"
	| "terminal_failed";

const STATUS_RANK: Record<NotificationStatus, number> = {
	pending: 0,
	sending: 1,
	provider_accepted: 2,
	delivered: 3,
	terminal_failed: 9,
};

// States that may still become terminal_failed (delivered may not).
const TERMINAL_ELIGIBLE: NotificationStatus[] = [
	"pending",
	"sending",
	"provider_accepted",
];

export const RETENTION_DAYS = 180;

export type EventInsert = {
	inquiryId: string;
	eventType: string;
	actor: "api" | "workflow" | "sweep" | "webhook" | "retention" | "admin";
	reasonCode?: string | null;
	attemptNumber?: number | null;
	providerEventId?: string | null;
	providerObjectId?: string | null;
	occurredAt?: Date | null;
	metadata?: Record<string, string | number | boolean | null>;
};

export async function recordEvent(
	client: PoolClient | Pool,
	event: EventInsert
): Promise<boolean> {
	const { rowCount } = await client.query(
		`INSERT INTO inquiry_events
			(inquiry_id, event_type, actor, reason_code, attempt_number,
			 provider_event_id, provider_object_id, code_version, occurred_at, metadata)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, COALESCE($9, now()), $10)
		 ON CONFLICT (provider_event_id) DO NOTHING`,
		[
			event.inquiryId,
			event.eventType,
			event.actor,
			event.reasonCode ?? null,
			event.attemptNumber ?? null,
			event.providerEventId ?? null,
			event.providerObjectId ?? null,
			CODE_VERSION,
			event.occurredAt ?? null,
			JSON.stringify(event.metadata ?? {}),
		]
	);
	return (rowCount ?? 0) > 0;
}

export type AcceptResult =
	| { outcome: "accepted"; inquiryId: string; acceptedAt: string }
	| { outcome: "duplicate"; inquiryId: string; acceptedAt: string }
	| { outcome: "conflict" };

/**
 * Single-transaction acceptance (dossier section 10, step 7): insert inquiry
 * plus accepted event, or return the existing inquiry for the same key.
 */
export async function acceptInquiry(input: {
	submissionKeyHash: string;
	requestDigest: string;
	inquiry: NormalizedInquiry;
	acquisition: Acquisition;
}): Promise<AcceptResult> {
	const pool = getPool();
	const client = await pool.connect();
	try {
		await client.query("BEGIN");
		const inserted = await client.query(
			`INSERT INTO inquiries
				(submission_key_hash, request_digest,
				 first_name, last_name, email, phone_e164, project_type,
				 rooms, square_footage, timeline, budget_range, message,
				 source, medium, campaign, landing_path, referrer_origin, captured_at,
				 delete_after)
			 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
				 $13, $14, $15, $16, $17, $18, now() + make_interval(days => $19))
			 ON CONFLICT (submission_key_hash) DO NOTHING
			 RETURNING id, accepted_at`,
			[
				input.submissionKeyHash,
				input.requestDigest,
				input.inquiry.firstName,
				input.inquiry.lastName,
				input.inquiry.email,
				input.inquiry.phoneE164,
				input.inquiry.projectType,
				input.inquiry.rooms,
				input.inquiry.squareFootage,
				input.inquiry.timeline,
				input.inquiry.budgetRange,
				input.inquiry.message,
				input.acquisition.source,
				input.acquisition.medium,
				input.acquisition.campaign,
				input.acquisition.landingPath,
				input.acquisition.referrerOrigin,
				input.acquisition.capturedAt ?? null,
				RETENTION_DAYS,
			]
		);

		if (inserted.rowCount === 1) {
			const row = inserted.rows[0];
			await recordEvent(client, {
				inquiryId: row.id,
				eventType: "inquiry_accepted",
				actor: "api",
				metadata: {
					project_type: input.inquiry.projectType,
					has_email: input.inquiry.email !== null,
					has_phone: input.inquiry.phoneE164 !== null,
				},
			});
			await client.query("COMMIT");
			return {
				outcome: "accepted",
				inquiryId: row.id,
				acceptedAt: new Date(row.accepted_at).toISOString(),
			};
		}

		// Same submission key seen before: compare payload digests.
		const existing = await client.query(
			`SELECT id, accepted_at, request_digest FROM inquiries
			 WHERE submission_key_hash = $1`,
			[input.submissionKeyHash]
		);
		await client.query("COMMIT");
		if (existing.rowCount !== 1) {
			// Row deleted between statements (retention) — treat as conflict.
			return { outcome: "conflict" };
		}
		const row = existing.rows[0];
		if (row.request_digest !== input.requestDigest) {
			return { outcome: "conflict" };
		}
		return {
			outcome: "duplicate",
			inquiryId: row.id,
			acceptedAt: new Date(row.accepted_at).toISOString(),
		};
	} catch (err) {
		await client.query("ROLLBACK").catch(() => {});
		throw err;
	} finally {
		client.release();
	}
}

/** Records a successful Workflow start; first writer wins. */
export async function markWorkflowStarted(
	inquiryId: string,
	runId: string,
	actor: "api" | "sweep"
): Promise<boolean> {
	const pool = getPool();
	const { rowCount } = await pool.query(
		`UPDATE inquiries
		 SET workflow_run_id = $2, workflow_started_at = now(), updated_at = now()
		 WHERE id = $1 AND workflow_started_at IS NULL`,
		[inquiryId, runId]
	);
	const marked = (rowCount ?? 0) > 0;
	await recordEvent(pool, {
		inquiryId,
		eventType: "workflow_started",
		actor,
		providerObjectId: runId,
		metadata: { first_start: marked },
	});
	return marked;
}

export async function recordWorkflowStartFailed(
	inquiryId: string,
	actor: "api" | "sweep",
	reasonCode: string
): Promise<void> {
	await recordEvent(getPool(), {
		inquiryId,
		eventType: "workflow_start_failed",
		actor,
		reasonCode,
	});
}

export type ClaimedInquiry = {
	id: string;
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
	source: string;
	medium: string;
	campaign: string;
	landingPath: string;
	referrerOrigin: string;
	acceptedAt: string;
	notificationAttempts: number;
};

/**
 * Atomic delivery claim (dossier section 11): advances pending -> sending for
 * exactly one workflow run. A run that already owns the claim may re-read it
 * (crash replay); any other duplicate start must abstain.
 */
export async function claimForSending(
	inquiryId: string,
	runId: string
): Promise<ClaimedInquiry | null> {
	const pool = getPool();
	const { rows } = await pool.query(
		`UPDATE inquiries
		 SET notification_status = 'sending',
		     workflow_run_id = $2,
		     workflow_started_at = COALESCE(workflow_started_at, now()),
		     updated_at = now()
		 WHERE id = $1
		   AND (notification_status = 'pending'
		        OR (notification_status = 'sending' AND workflow_run_id = $2))
		 RETURNING id, first_name, last_name, email, phone_e164, project_type,
		           rooms, square_footage, timeline, budget_range, message,
		           source, medium, campaign, landing_path, referrer_origin,
		           accepted_at, notification_attempts`,
		[inquiryId, runId]
	);
	if (rows.length === 0) return null;
	const r = rows[0];
	return {
		id: r.id,
		firstName: r.first_name,
		lastName: r.last_name,
		email: r.email,
		phoneE164: r.phone_e164,
		projectType: r.project_type,
		rooms: r.rooms,
		squareFootage: r.square_footage,
		timeline: r.timeline,
		budgetRange: r.budget_range,
		message: r.message,
		source: r.source,
		medium: r.medium,
		campaign: r.campaign,
		landingPath: r.landing_path,
		referrerOrigin: r.referrer_origin,
		acceptedAt: new Date(r.accepted_at).toISOString(),
		notificationAttempts: r.notification_attempts,
	};
}

export async function recordAbstained(
	inquiryId: string,
	runId: string
): Promise<void> {
	await recordEvent(getPool(), {
		inquiryId,
		eventType: "abstained",
		actor: "workflow",
		reasonCode: "claim_held_elsewhere",
		providerObjectId: runId,
	});
}

export async function recordNotificationAttempt(
	inquiryId: string,
	attemptNumber: number,
	outcome: { ok: boolean; errorCode?: string | null }
): Promise<void> {
	const pool = getPool();
	await pool.query(
		`UPDATE inquiries
		 SET notification_attempts = greatest(notification_attempts, $2),
		     last_notification_error_code = $3,
		     updated_at = now()
		 WHERE id = $1`,
		[inquiryId, attemptNumber, outcome.ok ? null : (outcome.errorCode ?? "unknown")]
	);
	await recordEvent(pool, {
		inquiryId,
		eventType: "notification_attempted",
		actor: "workflow",
		attemptNumber,
		reasonCode: outcome.ok ? null : (outcome.errorCode ?? "unknown"),
		metadata: { ok: outcome.ok },
	});
}

export async function markProviderAccepted(
	inquiryId: string,
	resendEmailId: string
): Promise<void> {
	const pool = getPool();
	await pool.query(
		`UPDATE inquiries
		 SET notification_status = 'provider_accepted',
		     resend_email_id = $2,
		     updated_at = now()
		 WHERE id = $1 AND notification_status IN ('pending', 'sending')`,
		[inquiryId, resendEmailId]
	);
	await recordEvent(pool, {
		inquiryId,
		eventType: "provider_accepted",
		actor: "workflow",
		providerObjectId: resendEmailId,
	});
}

/** Marks terminal_failed from eligible states; returns true if state changed. */
export async function markTerminalFailed(
	inquiryId: string,
	actor: "workflow" | "webhook",
	reasonCode: string
): Promise<boolean> {
	const pool = getPool();
	const { rowCount } = await pool.query(
		`UPDATE inquiries
		 SET notification_status = 'terminal_failed',
		     last_notification_error_code = $2,
		     updated_at = now()
		 WHERE id = $1 AND notification_status = ANY($3::text[])`,
		[inquiryId, reasonCode, TERMINAL_ELIGIBLE]
	);
	const changed = (rowCount ?? 0) > 0;
	if (changed) {
		await recordEvent(pool, {
			inquiryId,
			eventType: "terminal_failed",
			actor,
			reasonCode,
		});
	}
	return changed;
}

export async function recordTechnicalAlert(
	inquiryId: string,
	stage: "attempted" | "sent",
	reasonCode: string,
	providerObjectId?: string | null
): Promise<void> {
	await recordEvent(getPool(), {
		inquiryId,
		eventType: stage === "sent" ? "technical_alert_sent" : "technical_alert_attempted",
		actor: "workflow",
		reasonCode,
		providerObjectId: providerObjectId ?? null,
	});
}

export type WebhookAdvanceResult =
	| { handled: false; reason: "unknown_email" | "duplicate_event" }
	| { handled: true; becameTerminal: boolean; inquiryId: string };

/**
 * Maps a verified provider delivery event into the monotonic domain state
 * machine. Dedupes by provider event id; never regresses status.
 */
export async function advanceFromWebhook(input: {
	resendEmailId: string;
	providerEventId: string;
	kind: "delivered" | "delivery_delayed" | "bounced" | "failed" | "suppressed";
	occurredAt: Date | null;
	reasonCode?: string | null;
}): Promise<WebhookAdvanceResult> {
	const pool = getPool();
	const { rows } = await pool.query(
		`SELECT id, notification_status FROM inquiries WHERE resend_email_id = $1`,
		[input.resendEmailId]
	);
	if (rows.length === 0) return { handled: false, reason: "unknown_email" };
	const inquiryId: string = rows[0].id;
	const current = rows[0].notification_status as NotificationStatus;

	// Dedupe: event row insert is the idempotency barrier (unique provider id).
	const fresh = await recordEvent(pool, {
		inquiryId,
		eventType: input.kind,
		actor: "webhook",
		reasonCode: input.reasonCode ?? null,
		providerEventId: input.providerEventId,
		providerObjectId: input.resendEmailId,
		occurredAt: input.occurredAt,
	});
	if (!fresh) return { handled: false, reason: "duplicate_event" };

	let becameTerminal = false;
	if (input.kind === "delivered") {
		if (STATUS_RANK[current] < STATUS_RANK.delivered) {
			await pool.query(
				`UPDATE inquiries
				 SET notification_status = 'delivered', updated_at = now()
				 WHERE id = $1 AND notification_status IN ('pending', 'sending', 'provider_accepted')`,
				[inquiryId]
			);
		}
	} else if (
		input.kind === "bounced" ||
		input.kind === "failed" ||
		input.kind === "suppressed"
	) {
		becameTerminal = await markTerminalFailed(
			inquiryId,
			"webhook",
			input.reasonCode ?? input.kind
		);
	}
	// delivery_delayed: receipt only, no state change.
	return { handled: true, becameTerminal, inquiryId };
}

/** Inquiries pending more than five minutes with no workflow start. */
export async function findMissingStarts(limit = 50): Promise<string[]> {
	const { rows } = await getPool().query(
		`SELECT id FROM inquiries
		 WHERE notification_status = 'pending'
		   AND workflow_started_at IS NULL
		   AND accepted_at < now() - interval '5 minutes'
		 ORDER BY accepted_at
		 LIMIT $1`,
		[limit]
	);
	return rows.map((r) => r.id);
}

/** Daily retention: deletes expired inquiries; events cascade. */
export async function deleteExpiredInquiries(): Promise<number> {
	const { rowCount } = await getPool().query(
		`DELETE FROM inquiries WHERE delete_after < now()`
	);
	return rowCount ?? 0;
}
