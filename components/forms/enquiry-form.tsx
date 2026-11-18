"use client";

import { useState } from "react";
import { Field, SelectWrap, controlClass } from "./field";
import { cn } from "@/lib/utils";

const budgetBands = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "Above $10,000",
  "Prefer to discuss",
] as const;

const services = [
  { value: "design", label: "Bespoke website design & development" },
  { value: "maintenance", label: "Website maintenance & management" },
  { value: "security", label: "Website security assessment" },
  { value: "other", label: "Something else" },
] as const;

const contactMethods = ["Email", "WhatsApp", "Either"] as const;

/**
 * Stage 2: presentational only. Validation, rate limiting and delivery
 * arrive with /api/enquiry in Stage 5 — this component never fakes success.
 */
export function EnquiryForm({ className }: { className?: string }) {
  const [interacted, setInteracted] = useState(false);

  return (
    <form
      className={cn("grid gap-8", className)}
      onSubmit={(event) => {
        event.preventDefault();
        setInteracted(true);
      }}
      noValidate
    >
      <div className="grid gap-8 md:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={controlClass}
            placeholder="Your name"
          />
        </Field>

        <Field id="email" label="Email address" required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={controlClass}
            placeholder="you@company.com"
          />
        </Field>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Field id="company" label="Company or organisation">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={controlClass}
            placeholder="Optional"
          />
        </Field>

        <Field id="service" label="Service required" required>
          <SelectWrap>
            <select id="service" name="service" required className={controlClass} defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {services.map((service) => (
                <option key={service.value} value={service.value}>
                  {service.label}
                </option>
              ))}
            </select>
          </SelectWrap>
        </Field>
      </div>

      <Field
        id="description"
        label="Project description"
        hint="A short paragraph is enough. Scope, timeline and current website, if any."
        required
      >
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          className={cn(controlClass, "resize-none")}
          placeholder="What are you building, and what does success look like?"
        />
      </Field>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-label uppercase tracking-[0.18em] text-faint">
          Budget range
        </legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {budgetBands.map((band) => (
            <label
              key={band}
              className="flex cursor-pointer items-center gap-3 border border-line px-4 py-3 text-copy-sm text-muted transition-colors duration-300 has-[:checked]:border-accent has-[:checked]:text-foreground hover:border-line-strong"
            >
              <input
                type="radio"
                name="budget"
                value={band}
                className="h-3 w-3 appearance-none rounded-full border border-line-strong checked:border-accent checked:bg-accent"
              />
              {band}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-label uppercase tracking-[0.18em] text-faint">
          Preferred contact method
        </legend>
        <div className="flex flex-wrap gap-6">
          {contactMethods.map((method) => (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-2 text-copy-sm text-muted"
            >
              <input
                type="radio"
                name="contactMethod"
                value={method}
                defaultChecked={method === "Email"}
                className="h-3 w-3 appearance-none rounded-full border border-line-strong checked:border-accent checked:bg-accent"
              />
              {method}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot: visually removed and skipped by assistive tech. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.8125rem] leading-relaxed text-faint">
          Your details are used only to respond to this enquiry. NDAs available on request.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-3 whitespace-nowrap bg-accent px-9 py-4 font-sans text-[0.75rem] uppercase tracking-[0.16em] text-[color:var(--accent-contrast)] transition-colors duration-500 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
        >
          Send private enquiry
        </button>
      </div>

      <p aria-live="polite" className="min-h-[1.25rem] text-[0.8125rem] text-accent">
        {interacted
          ? "This preview is not connected yet. Email or WhatsApp reaches me directly in the meantime."
          : ""}
      </p>
    </form>
  );
}
