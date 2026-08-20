"use client";

import { track } from "@vercel/analytics";

// Typed four-event analytics adapter (dossier section 12, D-029). Vercel Web
// Analytics is aggregate behavioral evidence, not inquiry truth; Postgres
// accepted inquiries remain authoritative. Replacing the provider behind this
// adapter starts a new measurement epoch.

export const EVENT_VERSION = "pass02-v1";

export type AnalyticsEvent =
	| "call_clicked"
	| "text_clicked"
	| "quote_started"
	| "quote_submitted";

export const INTERACTION_LOCATIONS = [
	"header",
	"hero",
	"cta",
	"contact",
	"footer",
] as const;

export type InteractionLocation = (typeof INTERACTION_LOCATIONS)[number];

/**
 * Fire-and-forget: never blocks navigation, contact, or acceptance. Exactly
 * two custom properties; no PII, IDs, URLs, or query data.
 */
export function trackEvent(
	event: AnalyticsEvent,
	location: InteractionLocation
): void {
	if (!INTERACTION_LOCATIONS.includes(location)) return;
	try {
		track(event, {
			event_version: EVENT_VERSION,
			interaction_location: location,
		});
	} catch {
		// Analytics failure must never affect the customer path.
	}
}
