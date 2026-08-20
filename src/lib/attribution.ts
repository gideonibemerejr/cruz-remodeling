"use client";

// First-touch acquisition capture (dossier section 13). Frozen on the first
// page load of the local form lifecycle (sessionStorage scope), stored only on
// accepted inquiries, and never overwritten. All other query values are
// stripped; no term/content/click IDs, full referrer, or session ID.

const STORAGE_KEY = "cruz.acquisition.pass02";

export type FirstTouch = {
	source: string;
	medium: string;
	campaign: string;
	landingPath: string;
	referrerOrigin: string;
	capturedAt: string;
};

const TOKEN_RE = /^[a-z0-9][a-z0-9._-]*$/;

function sanitizeToken(value: string | null, fallback: string): string {
	if (!value) return fallback;
	const cleaned = value.trim().toLowerCase().slice(0, 100);
	return TOKEN_RE.test(cleaned) ? cleaned : fallback;
}

function sanitizeReferrerOrigin(referrer: string): string {
	if (!referrer) return "direct";
	try {
		const origin = new URL(referrer).origin;
		if (origin === window.location.origin) return "direct";
		return origin.slice(0, 255);
	} catch {
		return "direct";
	}
}

export function captureFirstTouch(): void {
	try {
		if (sessionStorage.getItem(STORAGE_KEY)) return;
		const params = new URLSearchParams(window.location.search);
		const firstTouch: FirstTouch = {
			source: sanitizeToken(params.get("utm_source"), "direct"),
			medium: sanitizeToken(params.get("utm_medium"), "unknown"),
			campaign: sanitizeToken(params.get("utm_campaign"), "unknown"),
			landingPath: (window.location.pathname || "/").slice(0, 255),
			referrerOrigin: sanitizeReferrerOrigin(document.referrer),
			capturedAt: new Date().toISOString(),
		};
		sessionStorage.setItem(STORAGE_KEY, JSON.stringify(firstTouch));
	} catch {
		// Storage unavailable: acquisition falls back to server defaults.
	}
}

export function getFirstTouch(): FirstTouch | null {
	try {
		const raw = sessionStorage.getItem(STORAGE_KEY);
		return raw ? (JSON.parse(raw) as FirstTouch) : null;
	} catch {
		return null;
	}
}
