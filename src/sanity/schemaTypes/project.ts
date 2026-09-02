import { ProjectsIcon } from "@sanity/icons/Projects";
import { defineArrayMember, defineField, defineType } from "sanity";

export const project = defineType({
	name: "project",
	title: "Project",
	type: "document",
	icon: ProjectsIcon,
	fields: [
		defineField({
			name: "title",
			title: "Project title",
			type: "string",
			description: "A short public title. Avoid a location or date until confirmed.",
			validation: (rule) => rule.required().max(100),
		}),
		defineField({
			name: "slug",
			title: "Web address",
			type: "slug",
			description: "Click Generate after entering the project title.",
			options: { source: "title", maxLength: 96 },
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "summary",
			title: "Project summary",
			type: "text",
			rows: 4,
			description:
				"Optional owner-confirmed scope or story. Leave blank when details are unknown.",
			validation: (rule) => rule.max(600),
		}),
		defineField({
			name: "services",
			title: "Related services",
			type: "array",
			description: "Select services represented by this project.",
			of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
			validation: (rule) => rule.unique(),
		}),
		defineField({
			name: "coverImage",
			title: "Cover image",
			type: "image",
			description: "The main image used to represent this project in project lists.",
			options: { hotspot: true },
			fields: [
				defineField({
					name: "alt",
					title: "Image description",
					type: "string",
					validation: (rule) => rule.required(),
				}),
			],
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "images",
			title: "Project images",
			type: "array",
			description: "Add the strongest images first and describe each one.",
			of: [
				defineArrayMember({
					type: "image",
					options: { hotspot: true },
					fields: [
						defineField({
							name: "alt",
							title: "Image description",
							type: "string",
							description: "Describe what is visible for people using screen readers.",
							validation: (rule) => rule.required(),
						}),
						defineField({
							name: "caption",
							title: "Caption",
							type: "string",
							description: "Optional owner-approved context shown with the image.",
						}),
					],
				}),
			],
			validation: (rule) => rule.min(1).error("Add at least one project image."),
		}),
		defineField({
			name: "beforeAfterPairs",
			title: "Before and after pairs",
			type: "array",
			description:
				"Pair photographs only when they show the same project or space before and after the work.",
			of: [
				defineArrayMember({
					name: "beforeAfterPair",
					title: "Before and after pair",
					type: "object",
					fields: [
						defineField({
							name: "beforeImage",
							title: "Before image",
							type: "image",
							options: { hotspot: true },
							fields: [defineField({ name: "alt", title: "Before image description", type: "string", validation: (rule) => rule.required() })],
							validation: (rule) => rule.required(),
						}),
						defineField({
							name: "afterImage",
							title: "After image",
							type: "image",
							options: { hotspot: true },
							fields: [defineField({ name: "alt", title: "After image description", type: "string", validation: (rule) => rule.required() })],
							validation: (rule) => rule.required(),
						}),
						defineField({
							name: "caption",
							title: "Context",
							type: "string",
							description: "Optional concise, owner-approved context for this transformation.",
							validation: (rule) => rule.max(200),
						}),
					],
					preview: { select: { media: "afterImage", title: "caption" }, prepare: ({ media, title }) => ({ media, title: title || "Before and after pair" }) },
				}),
			],
		}),
		defineField({
			name: "featured",
			title: "Featured project",
			type: "boolean",
			description: "Makes this project eligible for prominent use when the homepage does not set an explicit order.",
			initialValue: false,
		}),
		defineField({ name: "seo", title: "Search and sharing", type: "seo" }),
	],
	preview: {
		select: { title: "title", media: "coverImage", featured: "featured" },
		prepare: ({ title, media, featured }) => ({ title, media, subtitle: featured ? "Featured" : undefined }),
	},
});
