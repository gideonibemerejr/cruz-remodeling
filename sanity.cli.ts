import { defineCliConfig } from "sanity/cli";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

if (!projectId) {
	throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is required for Sanity CLI commands.");
}

export default defineCliConfig({ api: { projectId, dataset } });
