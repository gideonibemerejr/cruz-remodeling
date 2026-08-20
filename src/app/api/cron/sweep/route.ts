import { findMissingStarts } from "@/lib/inquiries/store";
import { startOwnerNotification } from "@/lib/notify/start";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const preferredRegion = "cle1";

// Thirty-minute missing-start sweep (dossier section 11, D-027). Starts
// Workflow runs for inquiries stuck pending; it NEVER sends email itself.
// Duplicate starts are harmless: the delivery claim and the Resend
// idempotency key are both idempotent. A failed run is retried by the next
// Cron invocation. No PII in output or logs.
export async function GET(req: Request) {
	const secret = process.env.CRON_SECRET;
	if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
		return new Response("Unauthorized", { status: 401 });
	}

	const ids = await findMissingStarts();
	let started = 0;
	for (const id of ids) {
		if (await startOwnerNotification(id, "sweep")) started += 1;
	}
	return Response.json({ scanned: ids.length, started });
}
