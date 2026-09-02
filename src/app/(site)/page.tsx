import type { Metadata } from "next";
import Contact from "@/components/home/contact";
import { ContactActions } from "@/components/site/contact-actions";
import { ProjectList } from "@/components/site/project-list";
import { ServiceList } from "@/components/site/service-list";
import { getHomepage, getProjects, getSiteSettings } from "@/sanity/lib/fetch";
import { BUSINESS } from "@/lib/business";
import { TransformationFold } from "@/components/home/transformation-fold";

export async function generateMetadata(): Promise<Metadata> {
	const [settings, homepage] = await Promise.all([getSiteSettings(), getHomepage()]);
	return { title: homepage?.seo?.title ?? settings?.seo?.title ?? "Cruz Remodeling", description: homepage?.seo?.description ?? settings?.seo?.description ?? "Contact Cruz Remodeling and view completed remodeling work.", robots: homepage?.seo?.noIndex ? { index: false, follow: false } : undefined, alternates: { canonical: "/" } };
}

export default async function Home() {
	const [settingsData, homepage, allProjects] = await Promise.all([getSiteSettings(), getHomepage(), getProjects()]);
	const settings = settingsData ?? { businessName: "Cruz Remodeling", phone: BUSINESS.phoneDisplay, email: BUSINESS.emailPublic, experience: "25+ years" };
	const projects = homepage?.featuredProjects?.length ? homepage.featuredProjects : allProjects;
	return <div className="home-page">
		<TransformationFold projects={projects} />
		<section className="trust-band" aria-label="Business information">
			<p>{BUSINESS.market}</p>
			<p><strong>{settings.experience}</strong> of experience</p>
			<ContactActions settings={settings} location="hero" />
			<a className="inquiry-action" href="#inquiry">{homepage?.primaryActionLabel ?? "Tell us about your project"}<span aria-hidden="true">→</span></a>
		</section>
		{projects.length ? <section id="completed-work" className="work-section" aria-labelledby="work-heading"><div className="section-title-row"><h2 id="work-heading">Completed work</h2><p>Open a project to review the photographs and verified details available.</p></div><ProjectList projects={projects}/></section> : null}
		{homepage?.featuredServices?.length ? <section id="services" className="services-section" aria-labelledby="services-heading"><div className="section-title-row"><h2 id="services-heading">Services</h2><p>Owner-approved services represented in the current project archive.</p></div><ServiceList services={homepage.featuredServices}/></section> : null}
		<section id="experience" className="owner-section" aria-labelledby="experience-heading"><h2 id="experience-heading">Talk directly with Cruz.</h2><div><p>Cruz personally handles customer conversations, estimates, and scheduling.</p>{settings.shortDescription ? <p>{settings.shortDescription}</p> : null}<ContactActions settings={settings} location="hero" /></div></section>
		<Contact />
	</div>;
}
