"use server";

import { headers } from "next/headers";

import { readEnquiry, validateEnquiry, type EnquiryState } from "@/lib/enquiry";
import { MailConfigError, sendEnquiryEmail } from "@/lib/mailer";
import { isRateLimited } from "@/lib/rate-limit";

const successMessage =
  "Thank you. Your enquiry has been sent and our team will reply shortly.";

async function getClientKey() {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
}

export async function submitEnquiry(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // honeypot: only bots fill this in
  if (formData.get("website")) {
    return { status: "success", message: successMessage };
  }

  const values = readEnquiry(formData);
  const errors = validateEnquiry(values);

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
      values,
    };
  }

  if (isRateLimited(await getClientKey())) {
    return {
      status: "error",
      message:
        "You have sent several enquiries in a short time. Please try again in a few minutes.",
      values,
    };
  }

  try {
    await sendEnquiryEmail(values);
  } catch (error) {
    if (error instanceof MailConfigError) {
      console.error(`[contact] ${error.message}`);
    } else {
      console.error("[contact] Could not send enquiry email:", error);
    }

    return {
      status: "error",
      message:
        "We could not send your enquiry right now. Please email or call us directly.",
      values,
    };
  }

  return { status: "success", message: successMessage };
}
