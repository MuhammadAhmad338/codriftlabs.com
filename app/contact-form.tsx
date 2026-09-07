"use client";

import { FormEvent, useState } from "react";

const labelClass = "grid gap-3 font-mono text-[10px] font-semibold uppercase tracking-[.06em] text-[#b6bac2]";
const fieldClass = "w-full rounded-none border-0 border-b border-[#404652] bg-transparent px-0 pt-2.5 pb-3.5 font-sans text-sm font-normal tracking-normal text-white normal-case outline-none transition-colors placeholder:text-[#666d79] focus:border-coral";
const buttonClass = "inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-5 bg-coral px-6 text-[13px] font-bold uppercase tracking-[.06em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#f44932]";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }

  if (submitted) {
    return <div className="flex min-h-[460px] flex-col items-start justify-center border border-[#303643] bg-[#141925] p-7 sm:p-[50px]" role="status"><span className="grid size-[50px] place-items-center rounded-full bg-lime text-[22px] text-ink">✓</span><h3 className="mt-[30px] mb-3 text-[34px] font-semibold">Message received.</h3><p className="max-w-[390px] leading-[1.7] text-[#a7abb4]">Thanks for reaching out. We&apos;ll be in touch within one business day.</p><button className="mt-6 cursor-pointer border-b border-white bg-transparent pb-1 text-white" type="button" onClick={() => setSubmitted(false)}>Send another message</button></div>;
  }

  return (
    <form className="grid gap-7 border border-[#303643] bg-[#141925] px-[22px] py-7 sm:p-[45px]" onSubmit={handleSubmit}>
      <div className="grid gap-6 sm:grid-cols-2"><label className={labelClass}>Name<input className={fieldClass} name="name" type="text" placeholder="Your name" autoComplete="name" required /></label><label className={labelClass}>Work email<input className={fieldClass} name="email" type="email" placeholder="you@company.com" autoComplete="email" required /></label></div>
      <label className={labelClass}>What can we help you build?<select className={`${fieldClass} [color-scheme:dark]`} name="projectType" defaultValue=""><option value="" disabled>Select a service</option><option>Web or SaaS product</option><option>Mobile application</option><option>AI integration or agent</option><option>Business automation</option><option>Cloud or API integration</option></select></label>
      <label className={labelClass}>Tell us a little about the project<textarea className={`${fieldClass} resize-y`} name="message" placeholder="What are you looking to create, and why now?" rows={4} required /></label>
      <div className="mt-1 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"><span className="max-w-[200px] text-[9px] leading-[1.5] text-[#666d79]">By submitting, you agree to our privacy policy.</span><button className={`${buttonClass} w-full sm:w-auto`} type="submit">Send inquiry <i className="not-italic" aria-hidden="true">↗</i></button></div>
    </form>
  );
}
