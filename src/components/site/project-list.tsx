import Link from "next/link";
import type { ProjectSummary } from "@/sanity/lib/types";
import { SanityImage } from "./sanity-image";

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
	if (!projects.length) return <p>Project records are being prepared for publication.</p>;
	return (
		<ul className="project-list">
			{projects.map((project) => (
				<li key={project._id}>
					<article className="project-card">
						{project.coverImage?.asset?.url ? <Link className="project-card-image" href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true"><SanityImage image={project.coverImage} sizes="(max-width: 760px) 100vw, 50vw" /></Link> : null}
						<div className="project-card-copy"><h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
						{project.summary ? <p>{project.summary}</p> : null}
						{project.services?.length ? <p className="project-meta">Related work: {project.services.map((service) => service.name).join(", ")}</p> : null}</div>
					</article>
				</li>
			))}
		</ul>
	);
}
