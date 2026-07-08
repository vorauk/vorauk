"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/forms/FormField";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/graphics/IconSet";

export interface EnquiryFormConfig {
  audience: string;
  extraFieldLabel: string;
  extraFieldPlaceholder: string;
  messagePlaceholder: string;
}

type Errors = Partial<Record<"name" | "email" | "company" | "message", string>>;

export function EnquiryForm({ config }: { config: EnquiryFormConfig }) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email || !/^\S+@\S+\.\S+$/.test(email))
      nextErrors.email = "Please enter a valid email address.";
    if (!company) nextErrors.company = "Please enter your company name.";
    if (!message) nextErrors.message = "Please tell us a little about your enquiry.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="glass-card flex flex-col items-center rounded-2xl p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-400/20 text-green-400">
          <CheckIcon className="h-6 w-6" />
        </span>
        <p className="mt-4 font-display text-lg font-semibold text-white">
          Enquiry received
        </p>
        <p className="mt-2 max-w-sm text-sm text-navy-200">
          Thanks for getting in touch about {config.audience.toLowerCase()}. A
          member of the VORA team will be in contact shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField name="name" label="Full name" placeholder="Jane Smith" error={errors.name} />
        <FormField name="company" label="Company" placeholder="Company name" error={errors.company} />
        <FormField name="email" type="email" label="Email" placeholder="jane@company.com" error={errors.email} />
        <FormField name="phone" label="Phone (optional)" placeholder="07000 000000" />
      </div>

      <div className="mt-5">
        <FormField
          name="extra"
          label={config.extraFieldLabel}
          placeholder={config.extraFieldPlaceholder}
        />
      </div>

      <div className="mt-5">
        <FormField
          as="textarea"
          name="message"
          label="Your enquiry"
          placeholder={config.messagePlaceholder}
          error={errors.message}
        />
      </div>

      <Button type="submit" variant="primary" withArrow className="mt-6 w-full sm:w-auto">
        Submit Enquiry
      </Button>
    </form>
  );
}
