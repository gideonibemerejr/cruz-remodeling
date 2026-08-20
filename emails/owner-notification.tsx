// react-email dev preview (`npm run dev:email`) for the owner notification.
import OwnerNotification from "../src/components/templates/owner-notification";

export default function Preview() {
	return (
		<OwnerNotification
			firstName="Test"
			lastName="Preview"
			email="delivered@resend.dev"
			phoneE164="+12817278247"
			projectType="Kitchen Remodel"
			rooms="2-3 Rooms"
			squareFootage="500-1000 sq ft"
			timeline="1-3 months"
			budgetRange="Not sure"
			message="Synthetic preview data only. Not a real inquiry."
			acceptedAt="2026-08-19T00:00:00.000Z"
		/>
	);
}
