import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import AOSInit from "@/components/shared/aos-init";
import ButtonExpand from "@/components/shared/button-expand";
import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import SmoothScroll from "@/components/shared/lenis";
import Preloader from "@/components/shared/preloader";
import Providers from "@/components/shared/providers";
import ScrollButton from "@/components/shared/scroll-button";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
	return (
		<Providers>
			<Preloader />
			<Header />
			<SmoothScroll />
			<AOSInit />
			<ButtonExpand />
			<main>{children}</main>
			<ScrollButton />
			<Footer />
			<Analytics />
			<SpeedInsights />
		</Providers>
	);
}
