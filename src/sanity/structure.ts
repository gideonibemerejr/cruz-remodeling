import { CogIcon } from "@sanity/icons/Cog";
import { HomeIcon } from "@sanity/icons/Home";
import type { StructureResolver } from "sanity/structure";

export const singletonDocumentTypes = new Set(["siteSettings", "homepage"]);

export const structure: StructureResolver = (S) =>
	S.list()
		.title("Website content")
		.items([
			S.listItem()
				.title("Business Info")
				.icon(CogIcon)
				.child(
					S.document()
						.schemaType("siteSettings")
						.documentId("siteSettings")
						.title("Business Info")
				),
			S.listItem()
				.title("Homepage")
				.icon(HomeIcon)
				.child(
					S.document()
						.schemaType("homepage")
						.documentId("homepage")
						.title("Homepage")
				),
			S.divider(),
			S.documentTypeListItem("service").title("Services"),
			S.documentTypeListItem("project").title("Projects"),
		]);
