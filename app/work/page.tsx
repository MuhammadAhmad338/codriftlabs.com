import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { ProjectGrid } from "./project-grid";
import { projects } from "../projects";

export const metadata: Metadata = {
  title: "Our Work | CoDrift Labs",
  description: "Explore mobile products, AI tools, and digital experiences designed and built by CoDrift Labs.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1220] antialiased">
      <SiteHeader current="work" />

      {/* Hero */}
      <section className="bg-hero relative isolate overflow-hidden text-white">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-40 lg:px-10 lg:pb-24 lg:pt-48">
          <div className="max-w-4xl animate-reveal">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
              <span className="h-px w-6 bg-current" />
              Our work · 2023 — 2026
            </span>
            <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl lg:text-7xl">
              Products made <span className="text-gradient">to move.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              A selection of mobile applications, AI-powered products, web platforms, and purposeful digital experiences designed and engineered by CoDrift Labs.
            </p>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {[
              { label: "Projects", value: projects.length },
              { label: "Mobile apps", value: projects.filter((p) => p.tags.some((t) => t === "Mobile app")).length },
              { label: "Web apps", value: projects.filter((p) => p.tags.some((t) => t === "Web app" || t === "Web development")).length },
              { label: "AI & ML products", value: projects.filter((p) => p.tags.some((t) => t === "AI assistant" || t === "Machine learning")).length },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-[#0b1220]/80 p-6 backdrop-blur">
                <dt className="mt-1 text-sm text-slate-400">{stat.label}</dt>
                <dd className="font-display text-4xl font-extrabold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="h-12" />

      <ProjectGrid />

      {/* CTA */}
      <section className="bg-brand-gradient relative isolate overflow-hidden">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 text-white sm:py-20 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Your idea could be next</h2>
            <p className="mt-2 text-lg text-white/80">Tell us about your project — we&apos;ll reply within one business day.</p>
          </div>
          <Link href="/#contact" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#0b1220] shadow-xl transition-transform hover:-translate-y-0.5">
            Start a project
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <SiteFooter current="work" />
    </main>
  );
}
