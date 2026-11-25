import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { Reveal } from "../reveal";
import { CtaBand, GhostButton, PageHero, PrimaryButton, Arrow } from "../ui";
import { industries } from "../site-data";

export const metadata: Metadata = {
  title: "Industries | CoDrift Labs",
  description: "Software for manufacturing, cybersecurity, HR tech, marketplaces, education, developer tools and consumer apps.",
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1220]">
      <SiteHeader current="industries" />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        eyebrow="Industries we serve"
        title={<>Software shaped around <span className="text-gradient">how your industry works</span></>}
        intro={`We've designed and shipped products across ${industries.length} industries — bringing proven patterns, and fresh thinking, to every new project.`}
        actions={
          <>
            <PrimaryButton href="/contact">Talk about your industry</PrimaryButton>
            <GhostButton href="/work">Browse projects</GhostButton>
          </>
        }
      />

      {/* Quick jump */}
      <nav aria-label="Industries" className="sticky top-[72px] z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <ul className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3 lg:px-10">
          {industries.map((ind, i) => (
            <li key={ind.name} className="shrink-0">
              <a href={`#industry-${i}`} className="block rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0b1220]">
                {ind.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-7xl space-y-24 px-6 py-24 sm:space-y-32 sm:py-32 lg:px-10">
        {industries.map((ind, i) => (
          <section key={ind.name} id={`industry-${i}`} className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={i % 2 ? "lg:order-2" : ""}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-slate-100 shadow-2xl">
                <Image src={ind.image} alt={`${ind.name} project by CoDrift Labs`} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 600px" />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <span className="font-mono text-sm font-semibold text-[#2563eb]">0{i + 1}</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{ind.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{ind.description}</p>
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Products we&apos;ve built</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ind.examples.map((ex) => (
                    <span key={ex} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700">{ex}</span>
                  ))}
                </div>
              </div>
              <Link href="/work" className="group mt-8 inline-flex items-center gap-1.5 font-semibold text-[#2563eb]">
                View related work <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </section>
        ))}
      </div>

      <CtaBand title="Don't see your industry?" body="We bring the same engineering approach to new domains — let's talk." label="Get in touch" />
      <SiteFooter current="industries" />
    </main>
  );
}
