import { sanityClient } from "./client";
import { HOMEPAGE_QUERY, PROJECT_QUERY, PROJECTS_QUERY, SITE_SETTINGS_QUERY } from "./queries";
import type { Homepage, Project, ProjectSummary, SiteSettings } from "./types";

const options = { next: { revalidate: 60 } } as const;

export async function getSiteSettings() {
	return sanityClient.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY, {}, options);
}
export async function getHomepage() {
	return sanityClient.fetch<Homepage | null>(HOMEPAGE_QUERY, {}, options);
}
export async function getProjects() {
	return sanityClient.fetch<ProjectSummary[]>(PROJECTS_QUERY, {}, options);
}
export async function getProject(slug: string) {
	return sanityClient.fetch<Project | null>(PROJECT_QUERY, { slug }, options);
}
