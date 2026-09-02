import Image from "next/image";
import type { CmsImage } from "@/sanity/lib/types";

export function SanityImage({
	image,
	priority = false,
	className,
	sizes = "(max-width: 720px) 100vw, 720px",
}: {
	image?: CmsImage;
	priority?: boolean;
	className?: string;
	sizes?: string;
}) {
	if (!image?.asset?.url) return null;
	const dimensions = image.asset.metadata?.dimensions;
	return (
		<Image
			src={image.asset.url}
			alt={image.alt ?? ""}
			width={dimensions?.width ?? 1200}
			height={dimensions?.height ?? 800}
			priority={priority}
			sizes={sizes}
			className={className}
		/>
	);
}
