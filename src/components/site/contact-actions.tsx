import ContactLink from "@/components/shared/contact-link";
import type { InteractionLocation } from "@/lib/analytics";
import type { SiteSettings } from "@/sanity/lib/types";

export function ContactActions({ settings, location }: { settings: SiteSettings; location: InteractionLocation }) {
	return (
		<div className="contact-actions" aria-label="Contact Cruz Remodeling">
			<ContactLink kind="call" location={location} className="contact-link contact-link-call">
				<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5.1 3.5 8.4 3l2 4.8-2.1 1.7a15.5 15.5 0 0 0 6.2 6.2l1.7-2.1 4.8 2-.5 3.3c-.2 1.1-1.1 1.9-2.2 1.9C10 20.8 3.2 14 3.2 5.7c0-1.1.8-2 1.9-2.2Z"/></svg>
				Call {settings.phone}
			</ContactLink>
			<ContactLink kind="text" location={location} className="contact-link contact-link-text">
				<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4.5h16v11H9l-5 4v-15Z"/></svg>
				Text Cruz
			</ContactLink>
			<a className="contact-link contact-link-email" href={`mailto:${settings.email}`}>Email Cruz</a>
		</div>
	);
}
