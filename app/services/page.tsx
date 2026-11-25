import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { Reveal } from "../reveal";
import { CtaBand, GhostButton, PageHero, PrimaryButton, SectionHeading, Arrow, Check } from "../ui";
import { deliverySteps, servicePages } from "../services-data";
import { ServiceIcon } from "./illustrations";

export const metadata: Metadata = {
  title: "Services | CoDrift Labs",
  description: "Web development, mobile apps, DevOps, Kubernetes, AI solutions and UI/UX design — end-to-end software engineering by CoDrift Labs.",
};

function HeroVisual() {
  return (
    <div className="grid h-full grid-cols-3 gap-3" aria-hidden="true">
      {servicePages.map((s, i) => (
        <div
          key={s.slug}
          className={`animate-float flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur ${i % 2 ? "translate-y-6" : ""}`}
          style={{ animationDelay: `${i * 0.4}s` }}
        >
          <span className="grid size-11 place-content-center rounded-xl bg-brand-gradient text-white shadow-lg">
            <ServiceIcon kind={s.illustration} />
          </span>
          <span className="mt-6 font-display text-sm font-bold leading-tight text-white">{s.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1220]">
      <SiteHeader current="services" />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our services"
        title={<>End-to-end engineering, <span className="text-gradient">from idea to scale</span></>}
        intro="One team for web, mobile, cloud, Kubernetes, AI and design — so your product is planned, built and run without hand-offs between vendors."
        actions={
          <>
            <PrimaryButton href="/contact">Discuss your project</PrimaryButton>
            <GhostButton href="/work">See our work</GhostButton>
          </>
        }
        visual={<HeroVisual />}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading eyebrow="What we do" title="Choose the capability you need — or combine them" />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90} className="h-full">
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563eb]/40 hover:shadow-[0_30px_60px_-25px_rgba(11,18,32,0.3)]"
              >
                <span className="grid size-14 place-content-center rounded-2xl bg-blue-50 text-[#2563eb] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <ServiceIcon kind={s.illustration} className="size-7" />
                </span>
                <span className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">{s.eyebrow}</span>
                <h3 className="mt-1 font-display text-2xl font-bold">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{s.short}</p>
                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-6">
                  {s.outcomes.slice(0, 3).map((o) => (
                    <li key={o.title} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <span className="grid size-5 shrink-0 place-content-center rounded-full bg-blue-50 text-[#2563eb]"><Check className="size-3" /></span>
                      {o.title}
                    </li>
                  ))}
                </ul>
                <div className="min-h-6 flex-1" />
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb]">
                  Explore {s.name} <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading align="center" eyebrow="How we deliver" title="A clear process for every engagement" />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-7">
                  <span className="font-display text-5xl font-extrabold text-transparent [-webkit-text-stroke:1.5px_#2563eb]">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
      <SiteFooter current="services" />
    </main>
  );
}
