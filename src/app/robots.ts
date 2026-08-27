import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

// Production-aware robots (dossier section 14): only the canonical production
// site is crawlable; previews and any non-production deployment disallow all.
export default function robots(): MetadataRoute.Robots {
	const isProduction = process.env.VERCEL_ENV === "production";
	if (!isProduction) {
		return { rules: { userAgent: "*", disallow: "/" } };
	}
	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: ["/api/", "/studio", "/studio/"],
		},
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}
