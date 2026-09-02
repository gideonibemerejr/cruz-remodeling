import { WrenchIcon } from "@sanity/icons/Wrench";
import { defineField, defineType } from "sanity";

export const service = defineType({
	name: "service",
	title: "Service",
	type: "document",
	icon: WrenchIcon,
	fields: [
		defineField({
			name: "name",
			title: "Service name",
			type: "string",
			description: "Use the customer-facing name Cruz approves.",
			validation: (rule) => rule.required().max(80),
		}),
		defineField({
			name: "slug",
			title: "Web address",
			type: "slug",
			description: "Click Generate after entering the service name.",
			options: { source: "name", maxLength: 96 },
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "summary",
			title: "Short description",
			type: "text",
			rows: 3,
			description: "What this service is, using only owner-approved facts.",
			validation: (rule) => rule.max(300),
		}),
		defineField({
			name: "image",
			title: "Representative image",
			type: "image",
			options: { hotspot: true },
			fields: [
				defineField({
					name: "alt",
					title: "Image description",
					type: "string",
					description: "Describe what is visible; do not add marketing claims.",
					validation: (rule) => rule.required(),
				}),
			],
		}),
		defineField({
			name: "displayOrder",
			title: "Default order",
			type: "number",
			description: "Lower numbers appear first when no homepage order is selected.",
			validation: (rule) => rule.integer().min(0),
		}),
	],
	preview: { select: { title: "name", media: "image" } },
});
