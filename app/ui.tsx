import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function Check({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${dark ? "text-blue-300" : "text-[#2563eb]"}`}>
        <span className="h-px w-6 bg-current" />
        {eyebrow}
      </span>
      <h2 className={`mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-5xl ${dark ? "text-white" : "text-[#0b1220]"}`}>
        {title}
      </h2>
      {body && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{body}</p>}
    </Reveal>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-white">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-slate-200">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Dark page hero used by inner pages. `visual` renders on the right on large screens. */
export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  actions,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  breadcrumbs?: { label: string; href?: string }[];
  actions?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section className="bg-hero relative isolate overflow-hidden text-white">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10" />
      <div className={`mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44 ${visual ? "lg:grid-cols-12" : ""}`}>
        <div className={`animate-reveal ${visual ? "lg:col-span-6" : "max-w-4xl"}`}>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-200 backdrop-blur">
            <span className="size-1.5 rounded-full bg-blue-400" />
            {eyebrow}
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.75rem]">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{intro}</p>
          {actions && <div className="mt-9 flex flex-wrap items-center gap-4">{actions}</div>}
        </div>
        {visual && (
          <div className="animate-reveal [animation-delay:150ms] lg:col-span-6">
            <div className="mx-auto aspect-[52/42] w-full max-w-xl">{visual}</div>
          </div>
        )}
      </div>
    </section>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0b1220] shadow-xl transition-transform hover:-translate-y-0.5">
      {children}
      <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/5">
      {children}
    </Link>
  );
}

export function CtaBand({
  title = "Have a product in mind?",
  body = "Let's turn it into software your customers love.",
  href = "/contact",
  label = "Start a project",
}: {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-brand-gradient relative isolate overflow-hidden">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 text-white sm:py-20 lg:flex-row lg:items-center lg:px-10">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-2 text-lg text-white/80">{body}</p>
        </div>
        <Link href={href} className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#0b1220] shadow-xl transition-transform hover:-translate-y-0.5">
          {label} <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

/** Accessible FAQ list built on <details>. */
export function Faqs({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
      {items.map((f) => (
        <details key={f.q} className="group p-6 sm:p-7 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-bold text-[#0b1220]">
            {f.q}
            <span className="grid size-8 shrink-0 place-content-center rounded-full bg-slate-100 text-slate-500 transition-transform group-open:rotate-45 group-open:bg-[#2563eb] group-open:text-white">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
