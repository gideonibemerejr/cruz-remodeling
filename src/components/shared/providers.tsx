"use client";
import React, { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { captureFirstTouch } from "@/lib/attribution";

const queryClient = new QueryClient();

const Providers = ({ children }: { children: React.ReactNode }) => {
	// Freeze first-touch acquisition on the first page load of the local form
	// lifecycle (dossier section 13).
	useEffect(() => {
		captureFirstTouch();
	}, []);
	return (
		<QueryClientProvider client={queryClient}>
			<GoogleReCaptchaProvider
				reCaptchaKey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
				container={{
					parameters: {
						badge: "bottomleft",
						theme: "dark",
					},
				}}
			>
				{children}
			</GoogleReCaptchaProvider>
		</QueryClientProvider>
	);
};

export default Providers;
