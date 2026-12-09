"use client";

import { useActionState } from "react";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";

import { submitEnquiry } from "@/app/contact/actions";
import Button from "@/components/ui/Button";
import { enquiryIntro } from "@/data/contact";
import { initialEnquiryState } from "@/lib/enquiry";
import { siteConfig } from "@/data/site";

import FormField from "./FormField";

export default function EnquiryForm() {
  const [state, formAction, isPending] = useActionState(
    submitEnquiry,
    initialEnquiryState,
  );
  const { errors = {}, values } = state;

  return (
    <div className="relative rounded-xl border border-line bg-white p-6 shadow-[0_4px_24px_rgb(0_0_0/0.04)] before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-[#c5ccd4] before:to-transparent sm:p-8">
      <h2 className="text-xl font-bold">{enquiryIntro.title}</h2>
      <p className="mt-2 text-[13px] leading-normal text-body">
        {enquiryIntro.description}
      </p>

      {state.status === "success" ? (
        <div
          role="status"
          className="mt-8 flex gap-3 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-900"
        >
          <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p>{state.message}</p>
        </div>
      ) : (
        <form action={formAction} className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
          {state.status === "error" && state.message && (
            <div
              role="alert"
              className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800 sm:col-span-2"
            >
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
              <p>
                {state.message}
                {!state.errors && (
                  <>
                    {" "}
                    <a href={`mailto:${siteConfig.contact.email}`} className="underline">
                      {siteConfig.contact.email}
                    </a>
                  </>
                )}
              </p>
            </div>
          )}

          <FormField
            label="Full name"
            name="name"
            placeholder="Your Name"
            autoComplete="name"
            required
            defaultValue={values?.name}
            error={errors.name}
          />
          <FormField
            label="Company"
            name="company"
            placeholder="Company / Organisation"
            autoComplete="organization"
            defaultValue={values?.company}
            error={errors.company}
          />
          <FormField
            label="Email"
            name="email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            required
            defaultValue={values?.email}
            error={errors.email}
          />
          <FormField
            label="Phone / WhatsApp"
            name="phone"
            type="tel"
            placeholder="+123......."
            autoComplete="tel"
            defaultValue={values?.phone}
            error={errors.phone}
          />
          <FormField
            label="Project / Requirement"
            name="project"
            placeholder="e.g. Airport apron drainage, Sharjah"
            defaultValue={values?.project}
            error={errors.project}
            className="sm:col-span-2"
          />
          <FormField
            label="Message"
            name="message"
            placeholder="Briefly describe the requirement..."
            multiline
            required
            defaultValue={values?.message}
            error={errors.message}
            className="sm:col-span-2"
          />

          {/* honeypot */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <Button type="submit" disabled={isPending} className="w-full sm:col-span-2">
            {isPending ? (
              <>
                Sending
                <LoaderCircle className="size-4 animate-spin" aria-hidden />
              </>
            ) : (
              <>
                Send Enquiry
                <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
