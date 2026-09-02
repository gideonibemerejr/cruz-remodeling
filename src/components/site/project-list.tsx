import Link from "next/link";
import type { ProjectSummary } from "@/sanity/lib/types";
import { SanityImage } from "./sanity-image";

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
	if (!projects.length) return <p>Project records are being prepared for publication.</p>;
	return (
		<ul className="project-list">
			{projects.map((project) => (
				<li key={project._id}>
					<article>
						<SanityImage image={project.coverImage} />
						<h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
						{project.summary ? <p>{project.summary}</p> : null}
						{project.services?.length ? <p>Related work: {project.services.map((service) => service.name).join(", ")}</p> : null}
					</article>
				</li>
			))}
		</ul>
	);
}
