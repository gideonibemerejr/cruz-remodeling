import type { BeforeAfterPair } from "@/sanity/lib/types";
import { SanityImage } from "./sanity-image";

export function BeforeAfter({ pairs }: { pairs: BeforeAfterPair[] }) {
	if (!pairs.length) return null;
	return <section aria-labelledby="transformations-heading"><h2 id="transformations-heading">Before and after</h2>{pairs.map((pair) => <figure key={pair._key} className="before-after"><div><h3>Before</h3><SanityImage image={pair.beforeImage} /></div><div><h3>After</h3><SanityImage image={pair.afterImage} /></div>{pair.caption ? <figcaption>{pair.caption}</figcaption> : null}</figure>)}</section>;
}
