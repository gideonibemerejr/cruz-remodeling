import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import { metadata as studioMetadata, viewport } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";

export const metadata: Metadata = {
	...studioMetadata,
	title: "Cruz Remodeling Website Editor",
	description: null,
	alternates: null,
	openGraph: null,
	twitter: null,
};

export { viewport };

export default function StudioPage() {
	if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
		return (
			<main style={{ fontFamily: "sans-serif", margin: "4rem auto", maxWidth: 680, padding: "0 1.5rem" }}>
				<h1>Studio setup is incomplete</h1>
				<p>
					Add the Sanity project ID and dataset to this deployment before Cruz or
					family members use the editor.
				</p>
			</main>
		);
	}

	return <NextStudio config={config} />;
}
