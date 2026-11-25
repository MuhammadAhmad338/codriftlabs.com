import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "../../site-header";
import { SiteFooter } from "../../site-footer";
import { Reveal } from "../../reveal";
import { CtaBand, Faqs, GhostButton, PageHero, PrimaryButton, SectionHeading, Arrow, Check } from "../../ui";
import { deliverySteps, getService, servicePages } from "../../services-data";
import { ServiceIcon, ServiceIllustration } from "../illustrations";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} Services | CoDrift Labs`,
    description: service.intro,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);

  return (
    <main className="min-h-screen bg-white text-[#0b1220]">
      <SiteHeader current="services" />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.name }]}
        eyebrow={service.eyebrow}
        title={service.headline}
        intro={service.intro}
        actions={
          <>
            <PrimaryButton href="/contact">Talk to an expert</PrimaryButton>
            <GhostButton href="#accomplish">What we can do</GhostButton>
          </>
        }
        visual={<ServiceIllustration kind={service.illustration} />}
      />

      {/* What you can accomplish */}
      <section id="accomplish" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading
          eyebrow="What we can accomplish"
          title={`What ${service.name} can do for your business`}
          body="Real outcomes we deliver for teams, not just a list of technologies."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {service.outcomes.map((o, i) => (
            <Reveal key={o.title} delay={(i % 3) * 90} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(11,18,32,0.3)]">
                <span aria-hidden="true" className="absolute -right-3 -top-6 font-display text-[7rem] font-extrabold leading-none text-slate-100 transition-colors group-hover:text-blue-50">
                  {i + 1}
                </span>
                <span className="relative grid size-11 place-content-center rounded-xl bg-brand-gradient text-white shadow-md">
                  <Check className="size-5" />
                </span>
                <h3 className="relative mt-6 font-display text-xl font-bold">{o.title}</h3>
                <p className="relative mt-2 leading-relaxed text-slate-600">{o.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Included + stack */}
      <section className="bg-hero relative isolate overflow-hidden py-24 text-white sm:py-32">
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <SectionHeading dark eyebrow="What's included" title={`Our ${service.name} services`} />
            <Reveal className="mt-10 grid gap-3 sm:grid-cols-2">
              {service.included.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
                  <span className="grid size-6 shrink-0 place-content-center rounded-full bg-brand-gradient"><Check className="size-3.5" /></span>
                  <span className="text-[15px] font-medium text-slate-100">{item}</span>
                </div>
              ))}
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={100} className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Technology stack</h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.stack.map((t) => (
                  <span key={t} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white">{t}</span>
                ))}
              </div>
              <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Ideal for</h3>
              <ul className="mt-5 space-y-3">
                {service.idealFor.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-slate-200">
                    <Arrow className="mt-1 size-4 shrink-0 text-blue-300" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading align="center" eyebrow="How we deliver" title="From kickoff to launch — and beyond" />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-[#2563eb]/30 to-transparent md:block" />
          {deliverySteps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="relative text-center">
              <span className="relative mx-auto grid size-14 place-content-center rounded-full bg-brand-gradient font-display text-lg font-extrabold text-white shadow-[0_12px_30px_-10px_rgba(37, 99, 235,0.6)]">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <Reveal delay={100} className="mt-6">
              <p className="text-slate-600">Can&apos;t find your answer?</p>
              <Link href="/contact" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#2563eb]">
                Ask us directly <Arrow />
              </Link>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-8">
            <Faqs items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
        <SectionHeading eyebrow="Related services" title="Often combined with" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 90} className="h-full">
              <Link href={`/services/${r.slug}`} className="group flex h-full items-start gap-5 rounded-3xl border border-slate-200 p-7 transition-all hover:-translate-y-1 hover:border-[#2563eb]/40 hover:shadow-lg">
                <span className="grid size-12 shrink-0 place-content-center rounded-2xl bg-blue-50 text-[#2563eb] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <ServiceIcon kind={r.illustration} />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">{r.name}</span>
                  <span className="mt-1 block text-sm text-slate-600">{r.short}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title={`Ready to start with ${service.name}?`} body="Tell us about your project — we reply within one business day." />
      <SiteFooter current="services" />
    </main>
  );
}
