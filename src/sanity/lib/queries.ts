import { defineQuery } from "next-sanity";

const imageProjection = `{
  asset->{_id, url, metadata{lqip, dimensions{width, height}}}, alt, caption, crop, hotspot
}`;

export const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  businessName, phone, email, experience, shortDescription,
  seo{title, description, noIndex, sharingImage${imageProjection}}
}`);

export const HOMEPAGE_QUERY = defineQuery(`*[_id == "homepage"][0]{
  headline, introduction, primaryActionLabel,
  "featuredServices": featuredServices[]->{_id, name, "slug": slug.current, summary, image${imageProjection}},
  "featuredProjects": featuredProjects[]->{
    _id, title, "slug": slug.current, summary, coverImage${imageProjection}, services[]->{_id,name},
    beforeAfterPairs[]{_key, caption, beforeImage${imageProjection}, afterImage${imageProjection}}
  },
  seo{title, description, noIndex, sharingImage${imageProjection}}
}`);

export const PROJECTS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)] | order(featured desc, _updatedAt desc){
  _id, title, "slug": slug.current, summary, coverImage${imageProjection}, services[]->{_id,name},
  beforeAfterPairs[]{_key, caption, beforeImage${imageProjection}, afterImage${imageProjection}}
}`);

export const PROJECT_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug][0]{
  _id, title, "slug": slug.current, summary, coverImage${imageProjection}, services[]->{_id,name},
  images[]{_key, asset->{_id, url, metadata{lqip, dimensions{width, height}}}, alt, caption, crop, hotspot},
  beforeAfterPairs[]{_key, caption, beforeImage${imageProjection}, afterImage${imageProjection}},
  seo{title, description, noIndex, sharingImage${imageProjection}}
}`);

export const PROJECT_SLUGS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)]{"slug": slug.current}`);
export const SITEMAP_PROJECTS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current) && seo.noIndex != true]{"slug": slug.current, _updatedAt}`);
