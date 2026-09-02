import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/site/project-detail";
import { getProject } from "@/sanity/lib/fetch";
import { sanityClient } from "@/sanity/lib/client";
import { PROJECT_SLUGS_QUERY } from "@/sanity/lib/queries";

type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return sanityClient.fetch<{slug:string}[]>(PROJECT_SLUGS_QUERY, {}, { perspective: "published" }); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const project = await getProject(slug); if (!project) return {}; return { title: project.seo?.title ?? project.title, description: project.seo?.description ?? project.summary, robots: project.seo?.noIndex ? { index: false, follow: false } : undefined, alternates: { canonical: `/projects/${slug}` } }; }
export default async function ProjectPage({ params }: Props) { const { slug } = await params; const project = await getProject(slug); if (!project) notFound(); return <div className="project-page"><p className="back-link"><Link href="/#work">← Back to completed work</Link></p><ProjectDetail project={project}/><p className="project-inquiry-link"><Link href="/#inquiry">Tell us about your project <span aria-hidden="true">→</span></Link></p></div>; }
