import type { Metadata } from "next";
import "@/assets/css/global.css";
import "swiper/css";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import SmoothScroll from "@/components/shared/lenis";
import Preloader from "@/components/shared/preloader";
import AOSInit from "@/components/shared/aos-init";
import ScrollButton from "@/components/shared/scroll-button";

import ButtonExpand from "@/components/shared/button-expand";
import Providers from "@/components/shared/providers";
import { SITE_URL, BUSINESS } from "@/lib/business";

const calSans = localFont({
	src: "../fonts/cal-sans/fonts/webfonts/CalSans-Regular.woff2",
	variable: "--font-primary",
	display: "swap",
});

const inter = Inter({
	subsets: ["latin"],
	variable: "--font-inter",
	display: "swap",
});

// Production is indexable; previews and non-production deployments are not
// (dossier section 14). Facts come from the approved section 4 set only.
const isProduction = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	alternates: { canonical: "/" },
	robots: isProduction
		? { index: true, follow: true }
		: { index: false, follow: false },
	title: `${BUSINESS.publicName} — Residential Remodeling in Houston, TX`,
	description:
		"Residential remodeling in Houston and surrounding areas: painting, sheetrock, flooring, kitchens, bathrooms, carpentry, siding, power washing, patios, porches, fences, and gazebos. Call or text 281-727-8247.",
	openGraph: {
		title: `${BUSINESS.publicName} — Residential Remodeling`,
		description: `${BUSINESS.slogan} Serving Houston, Galveston, College Station, and surrounding areas.`,
		url: "/",
		siteName: BUSINESS.publicName,
		images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning={true}>
			<body
				className={`${inter.variable} ${calSans.variable} antialiased`}
				suppressHydrationWarning={true}
			>
				<Providers>
					<Preloader />
					<Header />
					<SmoothScroll />
					<AOSInit />
					<ButtonExpand />
					<main>{children}</main>
					<ScrollButton />
					<Footer />
				</Providers>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
