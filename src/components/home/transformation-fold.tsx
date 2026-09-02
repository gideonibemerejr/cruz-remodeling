import Link from "next/link";
import type { CmsImage, ProjectSummary } from "@/sanity/lib/types";
import { SanityImage } from "@/components/site/sanity-image";

type EvidencePanel = {
	key: string;
	label: "Before" | "After" | "Completed";
	image: CmsImage;
	href: string;
	title: string;
};

function collectEvidence(projects: ProjectSummary[]): EvidencePanel[] {
	const pairedProject = projects.find(
		(project) =>
			project.beforeAfterPairs?.[0]?.beforeImage?.asset?.url &&
			project.beforeAfterPairs[0].afterImage?.asset?.url,
	);

	if (pairedProject) {
		const pair = pairedProject.beforeAfterPairs![0];
		return [
			{
				key: `${pairedProject._id}-before`,
				label: "Before",
				image: pair.beforeImage,
				href: `/projects/${pairedProject.slug}`,
				title: pairedProject.title,
			},
			{
				key: `${pairedProject._id}-after`,
				label: "After",
				image: pair.afterImage,
				href: `/projects/${pairedProject.slug}`,
				title: pairedProject.title,
			},
		];
	}

	return projects
		.filter(
			(project): project is ProjectSummary & { coverImage: CmsImage } =>
				Boolean(project.coverImage?.asset?.url),
		)
		.slice(0, 3)
		.map((project) => ({
			key: `${project._id}-completed`,
			label: "Completed",
			image: project.coverImage,
			href: `/projects/${project.slug}`,
			title: project.title,
		}));
}

export function TransformationFold({ projects }: { projects: ProjectSummary[] }) {
	const evidence = collectEvidence(projects);

	return (
		<section id="work" className="transformation-fold" aria-labelledby="transformation-heading">
			{evidence.length ? (
				<h1 id="transformation-heading" className="visually-hidden">Completed work</h1>
			) : (
				<div className="transformation-heading-row">
					<h1 id="transformation-heading">Completed work, documented as it happened.</h1>
					<p>
						Real project photographs, kept in context. Open a project to see the
						available transformation record.
					</p>
				</div>
			)}
			{evidence.length ? (
				<div className={`evidence-sequence evidence-count-${evidence.length}`}>
					{evidence.map((panel, index) => (
						<figure className="evidence-panel" key={panel.key}>
							<div className="evidence-label">
								<span>{panel.label}</span>
								<span className="evidence-rule" aria-hidden="true" />
							</div>
							<Link href={panel.href} aria-label={`${panel.title}: ${panel.label} photograph`}>
								<SanityImage
									image={panel.image}
									priority={index === 0}
									className="evidence-image"
									sizes="(max-width: 760px) 92vw, 33vw"
								/>
							</Link>
						</figure>
					))}
				</div>
			) : (
				<div className="evidence-empty">
					<p>Project records are being prepared for publication.</p>
				</div>
			)}
		</section>
	);
}
