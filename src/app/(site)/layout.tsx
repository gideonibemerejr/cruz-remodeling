import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Providers from "@/components/shared/providers";
import { SiteHeader } from "@/components/site/header";
import { ContactActions } from "@/components/site/contact-actions";
import { getSiteSettings } from "@/sanity/lib/fetch";
import { BUSINESS } from "@/lib/business";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
	const settings = await getSiteSettings() ?? { businessName: "Cruz Remodeling", phone: BUSINESS.phoneDisplay, email: BUSINESS.emailPublic, experience: "25+ years" };
	return <Providers><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader settings={settings}/><main id="main-content" className="page-shell">{children}</main><footer><div><p className="footer-brand">{settings.businessName}</p><p>Residential remodeling · {settings.experience} of experience</p></div><ContactActions settings={settings} location="footer" /></footer><Analytics/><SpeedInsights/></Providers>;
}
