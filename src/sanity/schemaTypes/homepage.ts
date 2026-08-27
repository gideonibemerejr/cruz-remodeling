import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";

export const homepage = defineType({
	name: "homepage",
	title: "Homepage",
	type: "document",
	icon: HomeIcon,
	description:
		"Core homepage content for the replacement site. The website code controls layout and visual hierarchy.",
	fields: [
		defineField({
			name: "headline",
			title: "Main headline",
			type: "string",
			description: "The primary statement visitors should see first.",
			validation: (rule) => rule.required().max(100),
		}),
		defineField({
			name: "introduction",
			title: "Short introduction",
			type: "text",
			rows: 4,
			description: "A concise, owner-approved explanation of the business.",
			validation: (rule) => rule.max(400),
		}),
		defineField({
			name: "primaryActionLabel",
			title: "Main contact button text",
			type: "string",
			description: "For example, “Tell us about your project.”",
			validation: (rule) => rule.max(40),
		}),
		defineField({
			name: "featuredServices",
			title: "Featured services",
			type: "array",
			description: "Choose and order the services to emphasize on the homepage.",
			of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
			validation: (rule) => rule.unique().max(6),
		}),
		defineField({
			name: "featuredProjects",
			title: "Featured projects",
			type: "array",
			description: "Choose and order projects for the homepage.",
			of: [defineArrayMember({ type: "reference", to: [{ type: "project" }] })],
			validation: (rule) => rule.unique().max(6),
		}),
		defineField({ name: "seo", title: "Search and sharing", type: "seo" }),
	],
	preview: { prepare: () => ({ title: "Homepage" }) },
});
