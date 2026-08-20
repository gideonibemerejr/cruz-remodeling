"use client";
import React from "react";
import { TEL_HREF, SMS_HREF, BUSINESS } from "@/lib/business";
import { trackEvent, type InteractionLocation } from "@/lib/analytics";

// Direct owner-routable contact paths (dossier section 2). Events fire on
// real link activation, are non-blocking, and measure intent only.

type ContactLinkProps = {
	kind: "call" | "text";
	location: InteractionLocation;
	className?: string;
	children?: React.ReactNode;
};

const ContactLink = ({
	kind,
	location,
	className,
	children,
}: ContactLinkProps) => {
	const href = kind === "call" ? TEL_HREF : SMS_HREF;
	return (
		<a
			href={href}
			className={className}
			onClick={() =>
				trackEvent(kind === "call" ? "call_clicked" : "text_clicked", location)
			}
		>
			{children ??
				(kind === "call"
					? `Call ${BUSINESS.phoneDisplay}`
					: `Text ${BUSINESS.phoneDisplay}`)}
		</a>
	);
};

export default ContactLink;
