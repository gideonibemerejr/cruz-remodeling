import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
	name: "siteSettings",
	title: "Business Info",
	type: "document",
	icon: CogIcon,
	fields: [
		defineField({
			name: "businessName",
			title: "Business name",
			type: "string",
			description: "Use the exact public name Cruz wants customers to see.",
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "phone",
			title: "Phone number",
			type: "string",
			description: "The public number used for calls and text messages.",
			validation: (rule) =>
				rule.required().regex(/^\d{3}-\d{3}-\d{4}$/, {
					name: "phone number",
					invert: false,
				}),
		}),
		defineField({
			name: "email",
			title: "Email address",
			type: "email",
			description: "The public contact email address.",
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "experience",
			title: "Experience",
			type: "string",
			description: "Owner-confirmed display wording, for example “25+ years.”",
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "shortDescription",
			title: "Short business description",
			type: "text",
			rows: 3,
			description:
				"Optional owner-approved description. Leave blank rather than reusing old website claims.",
			validation: (rule) => rule.max(300),
		}),
		defineField({
			name: "seo",
			title: "Default search and sharing",
			type: "seo",
			description: "Fallback metadata for pages that do not provide their own.",
		}),
	],
	preview: {
		select: { title: "businessName", subtitle: "phone" },
	},
});
