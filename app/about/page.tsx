import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { Reveal } from "../reveal";
import { CtaBand, GhostButton, PageHero, PrimaryButton, SectionHeading, Arrow } from "../ui";
import { differentiators, stats, techGroups } from "../site-data";
import { deliverySteps, servicePages } from "../services-data";
import { StatCounter } from "../home/stat-counter";
import { ServiceIcon } from "../services/illustrations";

export const metadata: Metadata = {
  title: "About Us | CoDrift Labs",
  description: "CoDrift Labs is a software engineering company building web platforms, mobile apps, cloud infrastructure and AI solutions.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1220]">
      <SiteHeader current="about" />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
        eyebrow="About CoDrift Labs"
        title={<>We build the software <span className="text-gradient">behind what&apos;s next</span></>}
        intro="CoDrift Labs is a software engineering company helping startups and ambitious businesses design, build and scale web platforms, mobile apps, cloud infrastructure and AI solutions."
        actions={
          <>
            <PrimaryButton href="/contact">Work with us</PrimaryButton>
            <GhostButton href="/work">See our work</GhostButton>
          </>
        }
      />

      {/* Stats */}
      <section aria-label="At a glance" className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="-mt-12 grid grid-cols-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_60px_-30px_rgba(11,18,32,0.25)] lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`p-7 sm:p-9 ${i % 2 === 1 ? "border-l border-slate-200" : ""} ${i >= 2 ? "border-t border-slate-200 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <div className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                <StatCounter value={s.value} suffix={s.suffix} prefix={"prefix" in s ? s.prefix : ""} />
              </div>
              <p className="mt-2 text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Mission */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 sm:py-32 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Our mission" title="Engineering excellence, delivered as a partnership" />
        </div>
        <Reveal delay={100} className="space-y-6 text-lg leading-relaxed text-slate-600 lg:col-span-7">
          <p>
            Great products come from teams that care about the outcome — not just the ticket. We partner with founders and businesses to turn ideas into software that is fast, reliable and genuinely useful.
          </p>
          <p>
            Our team covers the full lifecycle: product strategy and design, web and mobile engineering, cloud and Kubernetes infrastructure, and production AI. That means fewer hand-offs, faster decisions and one team accountable for the result.
          </p>
          <p>
            Every project is built with typed, tested code, automated deployments and clear communication — so you always know where your product stands.
          </p>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading align="center" eyebrow="What we value" title="How we work with every client" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 90} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200 bg-white p-8">
                  <span className="font-mono text-sm font-semibold text-[#2563eb]">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading eyebrow="Our process" title="A delivery approach with no black boxes" />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {deliverySteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="h-full">
              <div className="h-full rounded-3xl bg-[#0b1220] p-7 text-white">
                <span className="grid size-11 place-content-center rounded-full bg-brand-gradient font-display font-extrabold">{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Capabilities */}
      <section className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionHeading eyebrow="Capabilities" title="Everything you need under one roof" />
            <Reveal delay={100} className="mt-10 grid gap-3 sm:grid-cols-2">
              {servicePages.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563eb]/40">
                  <span className="grid size-10 place-content-center rounded-xl bg-blue-50 text-[#2563eb]"><ServiceIcon kind={s.illustration} className="size-5" /></span>
                  <span className="font-display font-bold">{s.name}</span>
                  <Arrow className="ml-auto size-4 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-[#2563eb]" />
                </Link>
              ))}
            </Reveal>
          </div>
          <Reveal delay={150} className="rounded-3xl border border-slate-200 bg-white p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Our technology</h3>
            <div className="mt-6 space-y-6">
              {techGroups.map((g) => (
                <div key={g.name}>
                  <p className="font-display text-sm font-bold">{g.name}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {g.items.map((t) => (
                      <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let's build something great together" body="Tell us about your idea — we reply within one business day." />
      <SiteFooter current="about" />
    </main>
  );
}
