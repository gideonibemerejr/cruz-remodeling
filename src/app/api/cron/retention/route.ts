import { deleteExpiredInquiries } from "@/lib/inquiries/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const preferredRegion = "cle1";

// Daily retention task (D-030): production inquiry PII is deleted 180 days
// after acceptance; events cascade with the row. A missed run is caught by
// the next daily run. No PII in output or logs.
export async function GET(req: Request) {
	const secret = process.env.CRON_SECRET;
	if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
		return new Response("Unauthorized", { status: 401 });
	}

	const deleted = await deleteExpiredInquiries();
	return Response.json({ deleted });
}
