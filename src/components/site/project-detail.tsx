import type { Project } from "@/sanity/lib/types";
import { BeforeAfter } from "./before-after";
import { SanityImage } from "./sanity-image";

export function ProjectDetail({ project }: { project: Project }) {
	return <article className="project-detail"><header className="project-detail-header"><div><h1>{project.title}</h1>{project.summary ? <p>{project.summary}</p> : null}{project.services?.length ? <p className="project-meta">Related work: {project.services.map((service) => service.name).join(", ")}</p> : null}</div><SanityImage image={project.coverImage} priority sizes="(max-width: 760px) 100vw, 65vw" /></header><BeforeAfter pairs={project.beforeAfterPairs ?? []}/>{project.images?.length ? <section className="project-gallery-section" aria-labelledby="gallery-heading"><h2 id="gallery-heading">Project gallery</h2><div className="gallery">{project.images.map((image) => <figure key={image._key}><SanityImage image={image}/>{image.caption ? <figcaption>{image.caption}</figcaption> : null}</figure>)}</div></section> : null}</article>;
}
