"use client";

import { FormEvent, useState } from "react";

const projectTypes = [
  "Web or SaaS product",
  "Mobile application",
  "AI integration or agent",
  "Business automation",
  "Cloud or API integration",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [projectType, setProjectType] = useState<string>("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="animate-fade-in rounded-2xl border border-emerald-600/15 bg-emerald-50/60 p-8 text-center"
        role="status"
      >
        <span className="mx-auto grid size-12 place-content-center rounded-full bg-emerald-600 text-white shadow-sm">
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h3 className="mt-4 text-xl font-semibold tracking-tight">Message received</h3>
        <p className="mt-1.5 text-sm text-gray-600">
          Thanks for reaching out. We&apos;ll be in touch within one business day.
        </p>
        <button
          className="mt-6 text-sm font-medium text-[#2563eb] hover:underline"
          type="button"
          onClick={() => {
            setSubmitted(false);
            setProjectType("");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-2 block text-sm font-medium text-gray-800">
            Name
          </label>
          <input id="cf-name" className="field" name="name" type="text" placeholder="Your name" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-2 block text-sm font-medium text-gray-800">
            Work email
          </label>
          <input id="cf-email" className="field" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 block text-sm font-medium text-gray-800">What can we help you build?</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((type) => {
            const active = projectType === type;
            return (
              <label
                key={type}
                className={`cursor-pointer select-none rounded-full border px-4 py-2 text-sm transition-all has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#2563eb] has-[:focus-visible]:ring-offset-2 ${
                  active
                    ? "border-[#2563eb] bg-[#2563eb] text-white shadow-sm"
                    : "border-black/10 bg-[#f9f9fb] text-gray-700 hover:border-black/25 hover:bg-white"
                }`}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="projectType"
                  value={type}
                  checked={active}
                  onChange={() => setProjectType(type)}
                />
                {type}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="cf-message" className="mb-2 block text-sm font-medium text-gray-800">
          Tell us a little about the project
        </label>
        <textarea
          id="cf-message"
          className="field resize-y"
          name="message"
          placeholder="What are you looking to create, and why now?"
          rows={5}
          required
        />
      </div>

      <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-black/[0.06] pt-6 sm:flex-row sm:items-center">
        <span className="text-xs text-gray-500">By submitting, you agree to our privacy policy.</span>
        <button
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.98] sm:w-auto"
          type="submit"
        >
          Send inquiry
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </button>
      </div>
    </form>
  );
}
