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
				{children}
			</body>
		</html>
	);
}
