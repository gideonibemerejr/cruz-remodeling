import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";
import { sanityClient } from "@/sanity/lib/client";
import { SITEMAP_PROJECTS_QUERY } from "@/sanity/lib/queries";

// Homepage-only sitemap (dossier section 14). lastModified is omitted because
// no defensible per-URL modification date exists for the one-page site.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const projects = await sanityClient.fetch<{slug: string; _updatedAt: string}[]>(SITEMAP_PROJECTS_QUERY);
	return [{ url: `${SITE_URL}/` }, ...projects.map((project) => ({ url: `${SITE_URL}/projects/${project.slug}`, lastModified: project._updatedAt }))];
}
