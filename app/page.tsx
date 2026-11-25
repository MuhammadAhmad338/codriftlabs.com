import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { ContactForm } from "./contact-form";
import { Reveal } from "./reveal";
import { Hero } from "./home/hero";
import { StatCounter } from "./home/stat-counter";
import { IndustriesTabs } from "./home/industries-tabs";
import { CaseCarousel } from "./home/case-carousel";
import { differentiators, engagementSteps, insights, services, stats, techGroups } from "./site-data";

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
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

const icons: Record<string, React.ReactNode> = {
  spark: <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />,
  layers: <path d="m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5" />,
  cpu: <path d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 5h4v4h-4z" />,
  shield: <path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" />,
  eye: <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  chart: <path d="M3 3v18h18M7 15l4-4 3 3 6-6" />,
};

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#0b1220]">
      <SiteHeader current="home" />

      {/* 1. HERO */}
      <Hero />

      {/* 2. STATS BAND */}
      <section aria-label="CoDrift Labs at a glance" className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="grid grid-cols-2 overflow-hidden rounded-b-3xl border border-t-0 border-slate-200 bg-white shadow-[0_30px_60px_-30px_rgba(11,18,32,0.25)] lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`p-7 sm:p-9 ${i % 2 === 1 ? "border-l border-slate-200" : ""} ${i >= 2 ? "border-t border-slate-200 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <div className="font-display text-4xl font-extrabold tracking-tight text-[#0b1220] sm:text-5xl">
                <StatCounter value={s.value} suffix={s.suffix} prefix={"prefix" in s ? s.prefix : ""} />
              </div>
              <p className="mt-2 text-sm font-medium text-slate-500">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* 2b. TECHNOLOGY STRIP (sits where a "trusted by" logo wall would go) */}
      <section aria-label="Technologies we build with" className="mx-auto max-w-7xl px-6 pt-20 lg:px-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Technologies we build with</p>
        <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-14 hover:[animation-play-state:paused]">
            {[...techGroups.flatMap((g) => g.items), ...techGroups.flatMap((g) => g.items)].map((t, i, arr) => (
              <li
                key={`${t}-${i}`}
                aria-hidden={i >= arr.length / 2 ? true : undefined}
                className="shrink-0 font-display text-xl font-bold tracking-tight text-slate-300 transition-colors hover:text-[#0b1220]"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. INTRO / ABOUT */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24 sm:py-32 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title={<>From digital idea to <span className="bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">AI-powered advantage</span></>}
              body="CoDrift Labs partners with fast-growing startups and businesses to architect, design and deploy full-lifecycle software — from SaaS web platforms and offline-first mobile apps to automated AI agent pipelines."
            />
            <Reveal delay={100} className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Typed, tested, production-grade code", "One team across web, mobile, cloud & AI", "Working builds every sprint", "Support and scaling after launch"].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-content-center rounded-full bg-blue-50 text-[#2563eb]">
                    <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  </span>
                  <span className="text-[15px] font-medium text-slate-700">{p}</span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={150} className="mt-10">
              <Link href="#services" className="group inline-flex items-center gap-2 rounded-full bg-[#0b1220] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
                Discover our capabilities <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={100} className="relative pb-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-2xl">
              <Image src="/projects/loomflow-inventory.png" alt="LoomFlow operations platform built by CoDrift Labs" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 600px" />
            </div>
            <div className="absolute bottom-0 left-4 w-60 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:-left-8">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#2563eb]">Live in production</span>
              <p className="mt-1 font-display text-base font-bold leading-snug">LoomFlow operations platform</p>
              <p className="mt-1 text-xs text-slate-500">Next.js · PostgreSQL · SaaS</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="services" className="scroll-mt-16 bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Our services" title="End-to-end engineering for modern businesses" />
            <Reveal>
              <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2563eb]">
                View all services <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 90} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgba(11,18,32,0.3)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0b1220]">
                    <Image src={s.image} alt="" fill className="object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 300px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220]/80 to-transparent" />
                    <span className="absolute left-5 top-5 font-mono text-xs font-semibold text-white/80">0{i + 1}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.description}</p>
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                          <span className="size-1.5 shrink-0 rounded-full bg-[#2563eb]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="min-h-6 flex-1" />
                    <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] after:absolute after:inset-0">
                      Learn more <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES */}
      <section id="industries" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading
          eyebrow="Industries we serve"
          title="Domain experience across real products"
          body="We've designed and engineered software for teams in manufacturing, security, HR, marketplaces, education and more."
        />
        <div className="mt-14">
          <IndustriesTabs />
        </div>
        <Reveal className="mt-12">
          <Link href="/industries" className="group inline-flex items-center gap-2 rounded-full bg-[#0b1220] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5">
            Explore all industries <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>

      {/* 6. CASE STUDIES */}
      <section id="case-studies" className="bg-hero relative isolate scroll-mt-16 overflow-hidden py-24 text-white sm:py-32">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading dark eyebrow="Case studies" title="Proven solutions. Real-world impact." />
            <Reveal>
              <Link href="/work" className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-white hover:bg-white/5">
                All projects <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <Reveal className="mt-14">
            <CaseCarousel />
          </Reveal>
        </div>
      </section>

      {/* 7. TECHNOLOGY EXPERTISE */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading align="center" eyebrow="Technology expertise" title="Built with the tools modern products run on" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {techGroups.map((g, i) => (
            <Reveal key={g.name} delay={i * 70} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#2563eb]/40">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">{g.name}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((t) => (
                    <li key={t} className="font-display text-[15px] font-semibold text-[#0b1220]">{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8. WHY CODRIFT */}
      <section id="why" className="scroll-mt-16 bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading align="center" eyebrow="The CoDrift difference" title="Why teams choose to build with us" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 90} className="h-full">
                <div className="group h-full rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(11,18,32,0.3)]">
                  <span className="grid size-12 place-content-center rounded-2xl bg-blue-50 text-[#2563eb] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                    <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {icons[d.icon]}
                    </svg>
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS */}
      <section id="insights" className="mx-auto max-w-7xl scroll-mt-16 px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading eyebrow="Insights" title="Engineering perspectives from our team" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {insights.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(11,18,32,0.3)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <Image src={a.image} alt="" fill className="object-cover object-top transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 400px" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2563eb] shadow-sm">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs text-slate-500">{a.date} · {a.readTime}</span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug transition-colors group-hover:text-[#2563eb]">{a.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{a.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 10. PROCESS + CONTACT */}
      <section id="process" className="scroll-mt-16 bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading align="center" eyebrow="Let's talk" title="Getting started is simple" />
          <ol className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-6">
            {engagementSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100} className="relative text-center">
                {i < engagementSteps.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[calc(50%+48px)] top-8 hidden h-px w-[calc(100%-96px)] bg-gradient-to-r from-[#2563eb]/40 to-[#0ea5e9]/40 md:block" />
                )}
                <span className="mx-auto grid size-16 place-content-center rounded-full bg-brand-gradient font-display text-xl font-extrabold text-white shadow-[0_12px_30px_-10px_rgba(37, 99, 235,0.6)]">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-slate-600">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <div id="contact" className="mt-20 scroll-mt-28">
            <Reveal className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_40px_80px_-40px_rgba(11,18,32,0.35)] lg:grid-cols-12">
              <aside className="bg-hero relative flex flex-col justify-between gap-10 p-8 text-white lg:col-span-5 lg:p-12">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Get in touch</span>
                  <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight">Let&apos;s build what&apos;s next, together.</h2>
                  <p className="mt-4 leading-relaxed text-slate-300">
                    Tell us what you want to build — web, mobile app, cloud, or AI system. We&apos;ll get back to you with clear next steps and an architectural roadmap.
                  </p>
                </div>
                <div className="space-y-4 border-t border-white/10 pt-6 text-sm">
                  <a href="mailto:hello@codriftlabs.com" className="flex items-center gap-3 text-slate-200 hover:text-white">
                    <span className="grid size-10 place-content-center rounded-full bg-white/10">
                      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z" /><path d="m22 6-10 7L2 6" /></svg>
                    </span>
                    hello@codriftlabs.com
                  </a>
                  <p className="flex items-center gap-3 text-slate-200">
                    <span className="grid size-10 place-content-center rounded-full bg-white/10">
                      <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                    </span>
                    Reply within one business day
                  </p>
                </div>
              </aside>
              <div className="p-8 lg:col-span-7 lg:p-12">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11. CLOSING CTA */}
      <section className="bg-brand-gradient relative isolate overflow-hidden">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-70" />
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-16 text-white sm:py-20 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Have a product in mind?</h2>
            <p className="mt-2 text-lg text-white/80">Let&apos;s turn it into software your customers love.</p>
          </div>
          <Link href="#contact" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#0b1220] shadow-xl transition-transform hover:-translate-y-0.5">
            Start a project <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <SiteFooter current="home" />
    </div>
  );
}
