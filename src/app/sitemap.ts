import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

// Homepage-only sitemap (dossier section 14). lastModified is omitted because
// no defensible per-URL modification date exists for the one-page site.
export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: `${SITE_URL}/` }];
}
