import Link from "next/link";
import type { SiteSettings } from "@/sanity/lib/types";
import { ContactActions } from "./contact-actions";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
	return (
		<header className="site-header">
			<Link className="site-brand" href="/">{settings.businessName}</Link>
			<nav aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/#experience">Experience</Link><Link href="/#inquiry">Inquiry</Link></nav>
			<ContactActions settings={settings} location="header" />
		</header>
	);
}
