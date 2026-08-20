import { start } from "workflow/api";
import { ownerNotificationWorkflow } from "@/workflows/owner-notification";
import {
	markWorkflowStarted,
	recordWorkflowStartFailed,
} from "@/lib/inquiries/store";

// Scheduler seam (dossier section 6, portability): the database remains
// truth; replacing Vercel Workflow changes only this starter and the step
// runner, never inquiry IDs, states, or receipts.

export async function startOwnerNotification(
	inquiryId: string,
	actor: "api" | "sweep"
): Promise<boolean> {
	try {
		const run = await start(ownerNotificationWorkflow, [inquiryId]);
		await markWorkflowStarted(inquiryId, run.runId, actor);
		return true;
	} catch {
		// Leave the inquiry pending; the thirty-minute sweep recovers it.
		await recordWorkflowStartFailed(inquiryId, actor, "start_failed").catch(
			() => {}
		);
		return false;
	}
}
