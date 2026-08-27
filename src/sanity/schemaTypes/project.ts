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
	],
	preview: {
		select: { title: "title", media: "images.0" },
	},
});
