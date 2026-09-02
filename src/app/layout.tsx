import type { Metadata } from "next";
import "@/assets/css/global.css";
import { SITE_URL, BUSINESS } from "@/lib/business";

// Production is indexable; previews and non-production deployments are not
// (dossier section 14). Facts come from the approved section 4 set only.
const isProduction = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	alternates: { canonical: "/" },
	robots: isProduction
		? { index: true, follow: true }
		: { index: false, follow: false },
	title: BUSINESS.publicName,
	description:
		"Contact Cruz Remodeling and view completed remodeling work.",
	openGraph: {
		title: BUSINESS.publicName,
		description: "Contact Cruz Remodeling and view completed remodeling work.",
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
			<body suppressHydrationWarning={true}>
				<span
					hidden
					aria-hidden="true"
					dangerouslySetInnerHTML={{ __html: `<!--
THESIS: Transformation is the focal event; refuse the claim-first contractor hero.
OWN-WORLD: Warm stone ground, charcoal type, brick-red actions, documentary rules, square controls, and honest phone-photo crops.
STORY: Visitors inspect real work, learn the confirmed experience, then call, text, or submit an inquiry.
FIRST VIEWPORT: A compact header sits above a wide staged image fold; a factual contact band closes the composition and completed work begins below.
FORM: Documented Work / Transformation Fold, selected from the approved comp round; seed f5781782.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->` }}
				/>
				{children}
			</body>
		</html>
	);
}
