import type { Service } from "@/sanity/lib/types";
import { SanityImage } from "./sanity-image";

export function ServiceList({ services }: { services: Service[] }) {
	if (!services.length) return <p>The concise service list is awaiting owner approval.</p>;
	return <ul className="service-list">{services.map((service) => <li key={service._id}><article><SanityImage image={service.image} /><h3>{service.name}</h3>{service.summary ? <p>{service.summary}</p> : null}</article></li>)}</ul>;
}
