"use client";
import React, { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

import useSubmitInquiry, {
	InquiryRequestError,
} from "@/app/queries/hooks/useSubmitInquiry";
import {
	inquiryFormSchema,
	PROJECT_TYPES,
	ROOMS_OPTIONS,
	SQUARE_FOOTAGE_OPTIONS,
	TIMELINE_OPTIONS,
	BUDGET_RANGE_OPTIONS,
	type InquiryFormValues,
} from "@/lib/inquiries/schema";
import { getFirstTouch } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import ContactLink from "@/components/shared/contact-link";

function newSubmissionKey(): string {
	const bytes = new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return btoa(String.fromCharCode(...bytes))
		.replaceAll("+", "-")
		.replaceAll("/", "_")
		.replaceAll("=", "");
}

type SubmitState =
	| { kind: "idle" }
	| { kind: "accepted" }
	| { kind: "error"; message: string; showDirectContact: boolean };

const fieldError = "text-red-700 text-sm mt-1";
const labelClass = "block text-sm font-medium text-secondary mb-1";

const Contact = () => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<InquiryFormValues>({
		resolver: zodResolver(inquiryFormSchema),
	});
	const { executeRecaptcha } = useGoogleReCaptcha();
	const { submitInquiry, isPending } = useSubmitInquiry();

	// One cryptographically random key per form attempt lifecycle, retained
	// through timeout/retry and cleared only after accepted success or reset
	// (dossier section 10).
	const submissionKeyRef = useRef<string | null>(null);
	const quoteStartedRef = useRef(false);
	const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });

	const onFirstMeaningfulChange = useCallback(() => {
		if (!quoteStartedRef.current) {
			quoteStartedRef.current = true;
			if (!submissionKeyRef.current) {
				submissionKeyRef.current = newSubmissionKey();
			}
			trackEvent("quote_started", "contact");
		}
	}, []);

	const onSubmit = useCallback(
		async (data: InquiryFormValues) => {
			setSubmitState({ kind: "idle" });
			if (!executeRecaptcha) {
				setSubmitState({
					kind: "error",
					message:
						"The form isn't ready yet. Please wait a moment and try again, or reach us directly:",
					showDirectContact: true,
				});
				return;
			}
			let recaptchaToken: string;
			try {
				recaptchaToken = await executeRecaptcha("submit_inquiry");
			} catch {
				setSubmitState({
					kind: "error",
					message:
						"We couldn't verify your request. Please try again, or reach us directly:",
					showDirectContact: true,
				});
				return;
			}
			if (!submissionKeyRef.current) {
				submissionKeyRef.current = newSubmissionKey();
			}
			submitInquiry(
				{
					form: data,
					acquisition: getFirstTouch(),
					recaptchaToken,
					submissionKey: submissionKeyRef.current,
				},
				{
					onSuccess: (accepted) => {
						// quote_submitted fires once per accepted inquiry; a duplicate
						// accepted retry does not fire again (dossier section 12).
						if (!accepted.duplicate) {
							trackEvent("quote_submitted", "contact");
						}
						submissionKeyRef.current = null;
						quoteStartedRef.current = false;
						reset();
						setSubmitState({ kind: "accepted" });
					},
					onError: (error) => {
						const status =
							error instanceof InquiryRequestError ? error.status : 0;
						if (status === 409) {
							// Same key, different content: reset the attempt lifecycle.
							submissionKeyRef.current = null;
							setSubmitState({
								kind: "error",
								message:
									"Something went wrong with this attempt. Please submit again.",
								showDirectContact: false,
							});
						} else if (status === 422 || status === 400) {
							setSubmitState({
								kind: "error",
								message:
									"Please check the highlighted fields and try again.",
								showDirectContact: false,
							});
						} else if (status === 429) {
							setSubmitState({
								kind: "error",
								message:
									"We couldn't verify your request right now. Please try again in a few minutes, or reach us directly:",
								showDirectContact: true,
							});
						} else {
							// 503, network failure, and anything unexpected: keep the key
							// so a retry is deduplicated, and offer direct contact.
							setSubmitState({
								kind: "error",
								message:
									"We couldn't take your request right now. Please try again, or reach us directly:",
								showDirectContact: true,
							});
						}
					},
				}
			);
		},
		[executeRecaptcha, reset, submitInquiry]
	);

	const busy = isSubmitting || isPending;

	return (
		<section id="inquiry" aria-labelledby="inquiry-heading">
			<div className="container">
				<div className="section_header overflow-hidden">
					<p className="subtitle" data-aos="fade-down" data-aos-delay="400">
						Get In Touch
					</p>
					<h2 id="inquiry-heading" className="title">
						Ready to Start Your Project?
					</h2>
					<p data-aos="fade-up" data-aos-delay="800">
						Tell us about your project and we&apos;ll get back to you. Prefer to
						talk now? Call or text us directly.
					</p>
					<div className="flex flex-wrap gap-4 justify-center">
						<ContactLink kind="call" location="contact" className="btn group">
							<span className="relative z-10">Call 281-727-8247</span>
							<span className="btn_expand">
								<span className="btn_icon">
									<span aria-hidden="true">→</span>
								</span>
							</span>
						</ContactLink>
						<ContactLink kind="text" location="contact" className="btn group">
							<span className="relative z-10">Text 281-727-8247</span>
							<span className="btn_expand">
								<span className="btn_icon">
									<span aria-hidden="true">→</span>
								</span>
							</span>
						</ContactLink>
					</div>
				</div>

				<div className="max-w-full md:max-w-[85%] xl:max-w-3/4 mx-auto p-6 lg:p-10 bg-light-blue rounded">
					{submitState.kind === "accepted" ? (
						<div role="status" className="text-center space-y-4 py-8">
							<h3 className="text-secondary text-2xl font-primary font-bold">
								Request received
							</h3>
							<p className="text-neutral">
								Thanks for reaching out. Your project request has been received
								and Cruz Remodeling will follow up using
								the contact details you provided.
							</p>
							<p className="text-neutral">
								Need to talk sooner? Call or text{" "}
								<ContactLink
									kind="call"
									location="contact"
									className="underline font-medium"
								>
									281-727-8247
								</ContactLink>
								.
							</p>
						</div>
					) : (
						<form
							noValidate
							className="space-y-8"
							onSubmit={handleSubmit(onSubmit)}
							onChange={onFirstMeaningfulChange}
							data-aos="fade-up"
							data-aos-delay="400"
						>
							{/* Name inputs */}
							<div className="grid grid-cols-1 gap-8 sm:grid-cols-6">
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-first-name" className={labelClass}>
										First name{" "}
										<span aria-hidden="true" className="text-red-700">
											*
										</span>
									</label>
									<input
										id="inquiry-first-name"
										type="text"
										autoComplete="given-name"
										maxLength={80}
										required
										aria-required="true"
										aria-invalid={errors.firstName ? "true" : undefined}
										aria-describedby={
											errors.firstName ? "inquiry-first-name-error" : undefined
										}
										className="form-control"
										placeholder="Enter your first name"
										{...register("firstName")}
									/>
									{errors.firstName && (
										<p id="inquiry-first-name-error" className={fieldError}>
											{errors.firstName.message}
										</p>
									)}
								</div>
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-last-name" className={labelClass}>
										Last name{" "}
										<span className="text-neutral font-normal">(optional)</span>
									</label>
									<input
										id="inquiry-last-name"
										type="text"
										autoComplete="family-name"
										maxLength={80}
										aria-invalid={errors.lastName ? "true" : undefined}
										aria-describedby={
											errors.lastName ? "inquiry-last-name-error" : undefined
										}
										className="form-control"
										placeholder="Enter your last name"
										{...register("lastName")}
									/>
									{errors.lastName && (
										<p id="inquiry-last-name-error" className={fieldError}>
											{errors.lastName.message}
										</p>
									)}
								</div>
							</div>

							{/* Email and phone: at least one is required */}
							<fieldset className="grid grid-cols-1 gap-8 sm:grid-cols-6 border-0 p-0 m-0">
								<legend className="text-sm text-neutral mb-2 col-span-full float-left">
									How should we reach you? Provide an email address, a phone
									number, or both.
								</legend>
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-email" className={labelClass}>
										Email
									</label>
									<input
										id="inquiry-email"
										type="email"
										autoComplete="email"
										maxLength={254}
										aria-invalid={errors.email ? "true" : undefined}
										aria-describedby={
											errors.email ? "inquiry-email-error" : undefined
										}
										className="form-control"
										placeholder="you@example.com"
										{...register("email")}
									/>
									{errors.email && (
										<p id="inquiry-email-error" className={fieldError}>
											{errors.email.message}
										</p>
									)}
								</div>
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-phone" className={labelClass}>
										Phone
									</label>
									<input
										id="inquiry-phone"
										type="tel"
										autoComplete="tel"
										maxLength={32}
										aria-invalid={errors.phone ? "true" : undefined}
										aria-describedby={
											errors.phone ? "inquiry-phone-error" : undefined
										}
										className="form-control"
										placeholder="(281) 727-8247"
										{...register("phone")}
									/>
									{errors.phone && (
										<p id="inquiry-phone-error" className={fieldError}>
											{errors.phone.message}
										</p>
									)}
								</div>
							</fieldset>

							{/* Project type (required) */}
							<div>
								<label htmlFor="inquiry-project-type" className={labelClass}>
									Project type{" "}
									<span aria-hidden="true" className="text-red-700">
										*
									</span>
								</label>
								<select
									id="inquiry-project-type"
									required
									aria-required="true"
									aria-invalid={errors.projectType ? "true" : undefined}
									aria-describedby={
										errors.projectType ? "inquiry-project-type-error" : undefined
									}
									className="form-control"
									defaultValue=""
									{...register("projectType")}
								>
									<option value="" disabled>
										What type of project are you planning?
									</option>
									{PROJECT_TYPES.map((option) => (
										<option key={option} value={option}>
											{option}
										</option>
									))}
								</select>
								{errors.projectType && (
									<p id="inquiry-project-type-error" className={fieldError}>
										{errors.projectType.message}
									</p>
								)}
							</div>

							{/* Optional qualifiers */}
							<div className="grid grid-cols-1 gap-8 sm:grid-cols-6">
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-rooms" className={labelClass}>
										Rooms involved{" "}
										<span className="text-neutral font-normal">(optional)</span>
									</label>
									<select
										id="inquiry-rooms"
										className="form-control"
										defaultValue=""
										{...register("rooms")}
									>
										<option value="">How many rooms are involved?</option>
										{ROOMS_OPTIONS.map((option) => (
											<option key={option} value={option}>
												{option}
											</option>
										))}
									</select>
								</div>
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-square-footage" className={labelClass}>
										Approximate size{" "}
										<span className="text-neutral font-normal">(optional)</span>
									</label>
									<select
										id="inquiry-square-footage"
										className="form-control"
										defaultValue=""
										{...register("squareFootage")}
									>
										<option value="">
											What&apos;s the approximate square footage?
										</option>
										{SQUARE_FOOTAGE_OPTIONS.map((option) => (
											<option key={option} value={option}>
												{option}
											</option>
										))}
									</select>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-8 sm:grid-cols-6">
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-timeline" className={labelClass}>
										Timeline{" "}
										<span className="text-neutral font-normal">(optional)</span>
									</label>
									<select
										id="inquiry-timeline"
										className="form-control"
										defaultValue=""
										{...register("timeline")}
									>
										<option value="">When would you like to start?</option>
										{TIMELINE_OPTIONS.map((option) => (
											<option key={option} value={option}>
												{option}
											</option>
										))}
									</select>
								</div>
								<div className="sm:col-span-3">
									<label htmlFor="inquiry-budget" className={labelClass}>
										Budget range{" "}
										<span className="text-neutral font-normal">(optional)</span>
									</label>
									<select
										id="inquiry-budget"
										className="form-control"
										defaultValue=""
										{...register("budgetRange")}
									>
										<option value="">What&apos;s your budget range?</option>
										{BUDGET_RANGE_OPTIONS.map((option) => (
											<option key={option} value={option}>
												{option}
											</option>
										))}
									</select>
								</div>
							</div>

							{/* Project details (required) */}
							<div>
								<label htmlFor="inquiry-message" className={labelClass}>
									Project details{" "}
									<span aria-hidden="true" className="text-red-700">
										*
									</span>
								</label>
								<textarea
									id="inquiry-message"
									rows={4}
									maxLength={2000}
									required
									aria-required="true"
									aria-invalid={errors.message ? "true" : undefined}
									aria-describedby={
										errors.message ? "inquiry-message-error" : undefined
									}
									className="form-control"
									placeholder="Tell us about your project vision, specific requirements, or any questions you have..."
									{...register("message")}
								></textarea>
								{errors.message && (
									<p id="inquiry-message-error" className={fieldError}>
										{errors.message.message}
									</p>
								)}
							</div>

							{/* Privacy notice (dossier section 7) */}
							<p className="text-sm text-neutral">
								The information you submit is used to respond to your request
								and is retained in the site&apos;s system for up to 180 days.
								Please don&apos;t include sensitive personal information.
							</p>

							{/* Submission status */}
							<div aria-live="assertive">
								{submitState.kind === "error" && (
									<div className="space-y-3">
										<p className="text-red-700">{submitState.message}</p>
										{submitState.showDirectContact && (
											<p className="text-secondary">
												<ContactLink
													kind="call"
													location="contact"
													className="underline font-medium"
												>
													Call 281-727-8247
												</ContactLink>{" "}
												or{" "}
												<ContactLink
													kind="text"
													location="contact"
													className="underline font-medium"
												>
													text 281-727-8247
												</ContactLink>
												.
											</p>
										)}
									</div>
								)}
							</div>

							{/* Submit */}
							<div className="text-center">
								<button
									type="submit"
									disabled={busy}
									className={`btn group relative ${
										busy ? "opacity-50 cursor-not-allowed" : ""
									}`}
								>
									<span className="relative z-10">
										{busy ? "Sending..." : "Send Message"}
									</span>
									<span className="btn_expand">
										<span className="btn_icon">
											<span aria-hidden="true">→</span>
										</span>
									</span>
								</button>
							</div>
						</form>
					)}
				</div>
			</div>
		</section>
	);
};

export default Contact;
