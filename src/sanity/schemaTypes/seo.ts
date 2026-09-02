import { defineField, defineType } from "sanity";

export const seo = defineType({
	name: "seo",
	title: "Search and sharing",
	type: "object",
	description:
		"Optional search and social-sharing text. Leave blank until the wording is approved.",
	fields: [
		defineField({
			name: "title",
			title: "Page title",
			type: "string",
			description: "Usually shown in browser tabs and search results.",
			validation: (rule) => rule.max(60).warning("Aim for 60 characters or fewer."),
		}),
		defineField({
			name: "description",
			title: "Search description",
			type: "text",
			rows: 3,
			description: "A factual summary for search results. Avoid unsupported claims.",
			validation: (rule) =>
				rule.max(160).warning("Aim for 160 characters or fewer."),
		}),
		defineField({
			name: "sharingImage",
			title: "Sharing image",
			type: "image",
			description: "Used when this page is shared. A wide image works best.",
			options: { hotspot: true },
			fields: [
				defineField({
					name: "alt",
					title: "Image description",
					type: "string",
					description: "Describe what is visible in the image.",
					validation: (rule) => rule.required(),
				}),
			],
		}),
		defineField({
			name: "noIndex",
			title: "Hide from search engines",
			type: "boolean",
			description: "Use only when this public page should not appear in search results.",
			initialValue: false,
		}),
	],
});
