import type { Metadata } from "next";
import Contact from "@/components/home/contact";
import { ContactActions } from "@/components/site/contact-actions";
import { ProjectList } from "@/components/site/project-list";
import { ServiceList } from "@/components/site/service-list";
import { getHomepage, getProjects, getSiteSettings } from "@/sanity/lib/fetch";
import { BUSINESS } from "@/lib/business";

export async function generateMetadata(): Promise<Metadata> {
	const [settings, homepage] = await Promise.all([getSiteSettings(), getHomepage()]);
	return { title: homepage?.seo?.title ?? settings?.seo?.title ?? "Cruz Remodeling", description: homepage?.seo?.description ?? settings?.seo?.description ?? "Contact Cruz Remodeling and view completed remodeling work.", robots: homepage?.seo?.noIndex ? { index: false, follow: false } : undefined, alternates: { canonical: "/" } };
}

export default async function Home() {
	const [settingsData, homepage, allProjects] = await Promise.all([getSiteSettings(), getHomepage(), getProjects()]);
	const settings = settingsData ?? { businessName: "Cruz Remodeling", phone: BUSINESS.phoneDisplay, email: BUSINESS.emailPublic, experience: "25+ years" };
	const projects = homepage?.featuredProjects?.length ? homepage.featuredProjects : allProjects;
	return <>
		<section aria-labelledby="main-heading"><h1 id="main-heading">{homepage?.headline ?? settings.businessName}</h1>{homepage?.introduction ? <p>{homepage.introduction}</p> : null}<ContactActions settings={settings} location="hero" /></section>
		<section id="work" aria-labelledby="work-heading"><h2 id="work-heading">Completed work</h2><ProjectList projects={projects}/></section>
		<section id="services" aria-labelledby="services-heading"><h2 id="services-heading">Services</h2><ServiceList services={homepage?.featuredServices ?? []}/></section>
		<section aria-labelledby="experience-heading"><h2 id="experience-heading">Experience</h2><p>{settings.experience} of experience.</p>{settings.shortDescription ? <p>{settings.shortDescription}</p> : null}</section>
		<Contact />
	</>;
}
