export type CmsImage = {
	asset?: { _id: string; url: string; metadata?: { lqip?: string; dimensions?: { width: number; height: number } } };
	alt?: string;
	caption?: string;
	crop?: unknown;
	hotspot?: unknown;
};

export type SeoData = { title?: string; description?: string; noIndex?: boolean; sharingImage?: CmsImage };
export type Service = { _id: string; name: string; slug?: string; summary?: string; image?: CmsImage };
export type ProjectSummary = {
	_id: string;
	title: string;
	slug: string;
	summary?: string;
	coverImage?: CmsImage;
	services?: Pick<Service, "_id" | "name">[];
	beforeAfterPairs?: BeforeAfterPair[];
};
export type BeforeAfterPair = { _key: string; beforeImage: CmsImage; afterImage: CmsImage; caption?: string };
export type Project = ProjectSummary & { images?: (CmsImage & { _key: string })[]; beforeAfterPairs?: BeforeAfterPair[]; seo?: SeoData };
export type SiteSettings = { businessName: string; phone: string; email: string; experience: string; shortDescription?: string; seo?: SeoData };
export type Homepage = { headline: string; introduction?: string; primaryActionLabel?: string; featuredServices: Service[]; featuredProjects: ProjectSummary[]; seo?: SeoData };
