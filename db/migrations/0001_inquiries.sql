-- Pass 02: two-table inquiry model (dossier section 9, D-025).
-- Standard Postgres DDL only; no provider-specific SQL.

CREATE TABLE IF NOT EXISTS inquiries (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	-- Idempotency: hash of the browser submission key; the raw key is never stored.
	submission_key_hash text NOT NULL UNIQUE,
	-- Digest of the canonicalized business payload for same-key comparison.
	request_digest text NOT NULL,

	-- Minimized contact/project fields (dossier section 7).
	first_name text NOT NULL,
	last_name text,
	email text,
	phone_e164 text,
	project_type text NOT NULL,
	rooms text,
	square_footage text,
	timeline text,
	budget_range text,
	message text NOT NULL,

	-- Immutable first-touch acquisition (dossier section 13). Never overwritten.
	source text NOT NULL DEFAULT 'direct',
	medium text NOT NULL DEFAULT 'unknown',
	campaign text NOT NULL DEFAULT 'unknown',
	landing_path text NOT NULL DEFAULT '/',
	referrer_origin text NOT NULL DEFAULT 'direct',
	captured_at timestamptz,

	-- Owner-notification projection (dossier section 9).
	notification_status text NOT NULL DEFAULT 'pending'
		CHECK (notification_status IN ('pending', 'sending', 'provider_accepted', 'delivered', 'terminal_failed')),
	workflow_run_id text,
	workflow_started_at timestamptz,
	notification_attempts integer NOT NULL DEFAULT 0,
	resend_email_id text,
	last_notification_error_code text,

	accepted_at timestamptz NOT NULL DEFAULT now(),
	updated_at timestamptz NOT NULL DEFAULT now(),
	-- 180-day PII retention boundary (D-030).
	delete_after timestamptz NOT NULL,

	CHECK (email IS NOT NULL OR phone_e164 IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS idx_inquiries_missing_start
	ON inquiries (accepted_at)
	WHERE notification_status = 'pending' AND workflow_started_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_inquiries_delete_after ON inquiries (delete_after);
CREATE INDEX IF NOT EXISTS idx_inquiries_resend_email_id ON inquiries (resend_email_id);

CREATE TABLE IF NOT EXISTS inquiry_events (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	inquiry_id uuid NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
	event_type text NOT NULL,
	actor text NOT NULL,
	reason_code text,
	attempt_number integer,
	-- Webhook dedupe: provider event ids (svix-id) are unique when present.
	provider_event_id text UNIQUE,
	provider_object_id text,
	code_version text NOT NULL,
	occurred_at timestamptz NOT NULL DEFAULT now(),
	recorded_at timestamptz NOT NULL DEFAULT now(),
	-- Bounded, redacted metadata only. No PII, message content, raw bodies,
	-- full URLs, secrets, or full provider payloads.
	metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_inquiry_events_inquiry ON inquiry_events (inquiry_id, occurred_at);
