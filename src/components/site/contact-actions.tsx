import ContactLink from "@/components/shared/contact-link";
import type { InteractionLocation } from "@/lib/analytics";
import type { SiteSettings } from "@/sanity/lib/types";

export function ContactActions({ settings, location }: { settings: SiteSettings; location: InteractionLocation }) {
	return (
		<div className="contact-actions" aria-label="Contact Cruz Remodeling">
			<ContactLink kind="call" location={location}>Call {settings.phone}</ContactLink>
			<ContactLink kind="text" location={location}>Text {settings.phone}</ContactLink>
			<a href={`mailto:${settings.email}`}>Email {settings.email}</a>
		</div>
	);
}
