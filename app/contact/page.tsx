import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { Reveal } from "../reveal";
import { ContactForm } from "../contact-form";
import { Faqs, PageHero, SectionHeading } from "../ui";

export const metadata: Metadata = {
  title: "Contact Us | CoDrift Labs",
  description: "Tell us about your web, mobile, cloud or AI project. CoDrift Labs replies within one business day.",
};

const faqs = [
  { q: "How quickly will you respond?", a: "We reply to every inquiry within one business day with next steps." },
  { q: "What happens after I send a message?", a: "We schedule a short call to understand your goals, then share a proposed approach, timeline and estimate." },
  { q: "Do you work with early-stage startups?", a: "Yes — we work with startups building their first MVP as well as established businesses." },
  { q: "Will I own the code?", a: "Yes. You own all code, designs and infrastructure created for your project." },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1220]">
      <SiteHeader current="contact" />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Get in touch"
        title={<>Let&apos;s build <span className="text-gradient">what&apos;s next, together</span></>}
        intro="Tell us what you want to build — web, mobile, cloud, Kubernetes or AI. We'll get back to you with clear next steps and an architectural roadmap."
      />

      <section className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="-mt-12 grid gap-8 lg:grid-cols-12">
          <Reveal className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_40px_80px_-40px_rgba(11,18,32,0.35)] lg:col-span-8 lg:p-12">
            <h2 className="font-display text-2xl font-extrabold">Tell us about your project</h2>
            <p className="mt-1 mb-8 text-slate-500">We read every message and reply within one business day.</p>
            <ContactForm />
          </Reveal>

          <Reveal delay={100} className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl bg-[#0b1220] p-8 text-white">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Contact details</h3>
              <a href="mailto:hello@codriftlabs.com" className="mt-5 block font-display text-xl font-bold hover:text-blue-300">hello@codriftlabs.com</a>
              <p className="mt-2 text-sm text-slate-400">We reply within one business day.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 p-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">What happens next</h3>
              <ol className="mt-5 space-y-5">
                {["We review your message", "A short discovery call", "Proposal, timeline & estimate"].map((s, i) => (
                  <li key={s} className="flex items-center gap-4">
                    <span className="grid size-9 shrink-0 place-content-center rounded-full bg-brand-gradient font-display text-sm font-extrabold text-white">{i + 1}</span>
                    <span className="font-medium text-slate-700">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title="Before you reach out" />
        </div>
        <Reveal className="lg:col-span-8">
          <Faqs items={faqs} />
        </Reveal>
      </section>

      <SiteFooter current="contact" />
    </main>
  );
}
