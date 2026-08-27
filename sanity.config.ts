"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { singletonDocumentTypes, structure } from "./src/sanity/structure";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "missing-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export default defineConfig({
	name: "cruz-remodeling",
	title: "Cruz Remodeling Website",
	basePath: "/studio",
	projectId,
	dataset,
	plugins: [structureTool({ structure })],
	schema: {
		types: schemaTypes,
		templates: (templates) =>
			templates.filter(
				(template) => !singletonDocumentTypes.has(template.schemaType)
			),
	},
	document: {
		actions: (actions, context) =>
			singletonDocumentTypes.has(context.schemaType)
				? actions.filter(({ action }) => action !== "delete" && action !== "duplicate")
				: actions,
	},
});
