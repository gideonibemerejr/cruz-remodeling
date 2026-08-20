import { useMutation } from "@tanstack/react-query";
import type { InquiryFormValues } from "@/lib/inquiries/schema";
import type { FirstTouch } from "@/lib/attribution";

export type InquiryAccepted = {
	inquiryId: string;
	acceptedAt: string;
	duplicate: boolean;
};

export class InquiryRequestError extends Error {
	status: number;
	code: string;
	constructor(status: number, code: string) {
		super(code);
		this.status = status;
		this.code = code;
	}
}

async function submitInquiry(input: {
	form: InquiryFormValues;
	acquisition: FirstTouch | null;
	recaptchaToken: string;
	submissionKey: string;
}): Promise<InquiryAccepted> {
	const res = await fetch("/api/inquiries", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			// Retained through timeout/retry; never placed in analytics or URLs.
			"Idempotency-Key": input.submissionKey,
		},
		body: JSON.stringify({
			form: input.form,
			acquisition: input.acquisition ?? undefined,
			recaptchaToken: input.recaptchaToken,
		}),
	});
	// Success is only ever an accepted 2xx; every non-2xx is an error path.
	if (res.status === 202) {
		return (await res.json()) as InquiryAccepted;
	}
	let code = "unknown_error";
	try {
		const body = (await res.json()) as { error?: { code?: string } };
		code = body.error?.code ?? code;
	} catch {
		// Keep the generic code.
	}
	throw new InquiryRequestError(res.status, code);
}

const useSubmitInquiry = () => {
	const { mutate, isPending } = useMutation({ mutationFn: submitInquiry });
	return { submitInquiry: mutate, isPending };
};

export default useSubmitInquiry;
