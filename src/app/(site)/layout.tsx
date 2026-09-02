import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Providers from "@/components/shared/providers";
import { SiteHeader } from "@/components/site/header";
import { ContactActions } from "@/components/site/contact-actions";
import { getSiteSettings } from "@/sanity/lib/fetch";
import { BUSINESS } from "@/lib/business";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
	const settings = await getSiteSettings() ?? { businessName: "Cruz Remodeling", phone: BUSINESS.phoneDisplay, email: BUSINESS.emailPublic, experience: "25+ years" };
	return <Providers><SiteHeader settings={settings}/><main className="page-shell">{children}</main><footer><p>{settings.businessName}</p><ContactActions settings={settings} location="footer" /></footer><Analytics/><SpeedInsights/></Providers>;
}
