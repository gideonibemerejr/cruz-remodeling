import { createReadStream } from "node:fs";
import { basename, resolve } from "node:path";
import { createHash } from "node:crypto";
import { createClient } from "@sanity/client";
import { getCliClient } from "sanity/cli";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) {
	throw new Error(
		"Set NEXT_PUBLIC_SANITY_PROJECT_ID before seeding."
	);
}

const client = token
	? createClient({
			projectId,
			dataset,
			apiVersion: "2026-08-26",
			token,
			useCdn: false,
		})
	: getCliClient({
			projectId,
			dataset,
			apiVersion: "2026-08-26",
			useCdn: false,
		});

const imageDefinitions = {
	bathroomVanity: {
		path: "src/assets/images/bathrooms/bathroom-1.jpg",
		alt: "Bathroom with a white double vanity, two mirrors, and marble-pattern surfaces.",
	},
	bathroomWallpaper: {
		path: "src/assets/images/bathrooms/bathroom-18.jpg",
		alt: "Bathroom with a double vanity, oval mirrors, and floral wallpaper.",
	},
	kitchenCabinets: {
		path: "src/assets/images/kitchens/kitchen-2.jpg",
		alt: "Kitchen with gray lower cabinets, white upper cabinets, and gray tile backsplash.",
	},
	kitchenGlassCabinets: {
		path: "src/assets/images/kitchens/kitchen-1.jpg",
		alt: "Kitchen wall with white cabinets, glass doors, and gray tile backsplash.",
	},
	entryDoor: {
		path: "src/assets/images/doors/doors-1.jpg",
		alt: "Dark-stained front door with decorative glass and matching side panels.",
	},
	woodFence: {
		path: "src/assets/images/fencing/fencing-24.jpg",
		alt: "Long newly built wood privacy fence beside a residential yard.",
	},
};

function imageKey(path) {
	return createHash("sha1").update(path).digest("hex").slice(0, 12);
}

async function uploadImage(definition) {
	const absolutePath = resolve(definition.path);
	const asset = await client.assets.upload("image", createReadStream(absolutePath), {
		filename: basename(absolutePath),
	});

	return {
		_type: "image",
		_key: imageKey(definition.path),
		asset: { _type: "reference", _ref: asset._id },
		alt: definition.alt,
	};
}

async function upsertDraftBySlug(type, slug, document) {
	const existing = await client.fetch(
		`*[_type == $type && slug.current == $slug][0]{_id}`,
		{ type, slug },
		{ perspective: "raw" }
	);

	let baseId = existing?._id?.replace(/^drafts\./, "");
	if (!baseId) {
		// Let Sanity allocate the ordinary document ID, then move the shell into
		// draft space before adding any unverified content or draft references.
		const temporaryPublished = await client.create({ _type: type });
		baseId = temporaryPublished._id;
		await client
			.transaction()
			.createOrReplace({ _id: `drafts.${baseId}`, _type: type, ...document })
			.delete(baseId)
			.commit();
		return baseId;
	}

	await client.createOrReplace({
		_id: `drafts.${baseId}`,
		_type: type,
		...document,
	});
	return baseId;
}

const uploadedImages = {};
for (const [name, definition] of Object.entries(imageDefinitions)) {
	uploadedImages[name] = await uploadImage(definition);
}

await client.createOrReplace({
	_id: "siteSettings",
	_type: "siteSettings",
	businessName: "Cruz Remodeling",
	phone: "281-727-8247",
	email: "cruzremodeling77@hotmail.com",
	experience: "25+ years",
});

const serviceDefinitions = [
	["bathroom-remodeling", "Bathroom remodeling", uploadedImages.bathroomVanity],
	["kitchen-remodeling", "Kitchen remodeling", uploadedImages.kitchenCabinets],
	["entry-doors", "Entry doors", uploadedImages.entryDoor],
	["wood-fencing", "Wood fencing", uploadedImages.woodFence],
];

const serviceIds = {};
for (const [slug, name, image] of serviceDefinitions) {
	serviceIds[slug] = await upsertDraftBySlug("service", slug, {
		name,
		slug: { _type: "slug", current: slug },
		image,
	});
}

const projectDefinitions = [
	{
		slug: "bathroom-photo-set-owner-details-needed",
		title: "Bathroom photo set — owner details needed",
		serviceSlugs: ["bathroom-remodeling"],
		images: [uploadedImages.bathroomVanity, uploadedImages.bathroomWallpaper],
	},
	{
		slug: "kitchen-photo-set-owner-details-needed",
		title: "Kitchen photo set — owner details needed",
		serviceSlugs: ["kitchen-remodeling"],
		images: [uploadedImages.kitchenCabinets, uploadedImages.kitchenGlassCabinets],
	},
	{
		slug: "entry-door-photo-set-owner-details-needed",
		title: "Entry door photo set — owner details needed",
		serviceSlugs: ["entry-doors"],
		images: [uploadedImages.entryDoor],
	},
	{
		slug: "wood-fence-photo-set-owner-details-needed",
		title: "Wood fence photo set — owner details needed",
		serviceSlugs: ["wood-fencing"],
		images: [uploadedImages.woodFence],
	},
];

const projectIds = [];
for (const project of projectDefinitions) {
	const id = await upsertDraftBySlug("project", project.slug, {
		title: project.title,
		slug: { _type: "slug", current: project.slug },
		services: project.serviceSlugs.map((slug) => ({
			_type: "reference",
			_key: imageKey(`service:${slug}`),
			_ref: serviceIds[slug],
			_weak: true,
		})),
		coverImage: project.images[0],
		images: project.images,
		beforeAfterPairs: [],
		featured: true,
	});
	projectIds.push(id);
}

await client.createOrReplace({
	_id: "drafts.homepage",
	_type: "homepage",
	headline: "Cruz Remodeling",
	featuredServices: serviceDefinitions.map(([slug]) => ({
		_type: "reference",
		_key: imageKey(`homepage-service:${slug}`),
		_ref: serviceIds[slug],
		_weak: true,
	})),
	featuredProjects: projectIds.map((id) => ({
		_type: "reference",
		_key: imageKey(`homepage-project:${id}`),
		_ref: id,
		_weak: true,
	})),
});

console.log(
	"Seed complete: confirmed Business Info published; homepage, services, and projects remain drafts for owner review."
);
