"use client";

import Link from "next/link";
import { useState } from "react";
import { ServiceIllustration } from "../services/illustrations";
import type { IllustrationKind } from "../services-data";

type Slide = {
  eyebrow: string;
  title: [string, string];
  tags?: string[];
  body?: string;
  cta: { label: string; href: string };
  visual: IllustrationKind;
  /** Background tint for this slide (two radial glows). */
  glow: [string, string];
  nav: string;
};

const slides: Slide[] = [
  {
    eyebrow: "CoDrift Labs",
    title: ["AI-Native Software", "Engineering Partner"],
    tags: ["Product Development", "AI Engineering", "Cloud & DevOps"],
    cta: { label: "Let's connect", href: "/contact" },
    visual: "web",
    glow: ["rgba(37,99,235,0.45)", "rgba(14, 165, 233,0.35)"],
    nav: "Software engineering partner",
  },
  {
    eyebrow: "AI & Agentic Systems",
    title: ["Put AI to work on", "your real business problems"],
    body: "Custom AI agents, LLM integrations and RAG pipelines grounded in your data — built with production-grade safeguards.",
    cta: { label: "Learn more", href: "/services/ai-solutions" },
    visual: "ai",
    glow: ["rgba(14, 165, 233,0.5)", "rgba(59, 130, 246,0.25)"],
    nav: "AI solutions",
  },
  {
    eyebrow: "Cloud, DevOps & Kubernetes",
    title: ["Ship faster with", "zero-downtime releases"],
    body: "Automated CI/CD, infrastructure as code and self-healing Kubernetes clusters on AWS and Google Cloud.",
    cta: { label: "Learn more", href: "/services/devops" },
    visual: "kubernetes",
    glow: ["rgba(14,165,233,0.45)", "rgba(16,185,129,0.25)"],
    nav: "Cloud & Kubernetes",
  },
  {
    eyebrow: "Web & Mobile Apps",
    title: ["Products people love", "on every screen"],
    body: "Fast web platforms and native-feeling iOS & Android apps — from MVP to App Store launch and beyond.",
    cta: { label: "Learn more", href: "/services/mobile-app-development" },
    visual: "mobile",
    glow: ["rgba(37,99,235,0.45)", "rgba(14,165,233,0.3)"],
    nav: "Web & mobile apps",
  },
];

const SLIDE_MS = 7000;
const pad = (n: number) => String(n).padStart(2, "0");

function ArrowBtn({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous slide" : "Next slide"}
      className="grid size-12 place-content-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0b1220]"
    >
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
      </svg>
    </button>
  );
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  const go = (d: number) => setIndex((i) => (i + d + slides.length) % slides.length);
  const autoNext = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    go(1);
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Highlights"
      className={`relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#070c17] text-white ${paused ? "paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Full-bleed slide backgrounds (crossfade + slow zoom) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {slides.map((s, i) => (
          <div
            key={s.nav}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
            style={{
              background: `radial-gradient(55% 70% at 78% 35%, ${s.glow[0]} 0%, transparent 65%), radial-gradient(45% 60% at 95% 95%, ${s.glow[1]} 0%, transparent 60%), #070c17`,
            }}
          >
            <div className={`absolute inset-y-0 right-[-8%] flex w-[75%] items-center opacity-60 lg:right-[-2%] lg:w-[60%] lg:opacity-90 ${i === index ? "hero-zoom" : ""}`}>
              <ServiceIllustration kind={s.visual} />
            </div>
          </div>
        ))}
        {/* Readability overlay, like a photo hero */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070c17] via-[#070c17]/85 to-[#070c17]/10" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#070c17] to-transparent" />
        <div className="grid-lines absolute inset-0 opacity-50" />
      </div>

      {/* Slide content */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pb-16 pt-36 lg:px-10 lg:pt-40">
        <div key={index} className="max-w-3xl" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
          {/* Counter */}
          <div className="hero-in flex items-center gap-4 font-mono text-sm text-white/60">
            <span className="text-white">{pad(index + 1)}</span>
            <span className="h-px w-12 bg-white/30" />
            <span>{pad(slides.length)}</span>
          </div>

          <p className="hero-in mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-blue-300 [animation-delay:80ms]">
            {slide.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[5rem]">
            <span className="hero-in block [animation-delay:140ms]">{slide.title[0]}</span>
            <span className="hero-in block text-gradient [animation-delay:220ms]">{slide.title[1]}</span>
          </h1>

          {slide.tags ? (
            <ul className="hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-base font-medium text-slate-200 sm:text-lg [animation-delay:300ms]">
              {slide.tags.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="size-2 rounded-full bg-brand-gradient" />
                  {t}
                </li>
              ))}
            </ul>
          ) : (
            <p className="hero-in mt-7 max-w-xl text-lg leading-relaxed text-slate-300 [animation-delay:300ms]">{slide.body}</p>
          )}

          <div className="hero-in mt-10 flex flex-wrap items-center gap-4 [animation-delay:380ms]">
            <Link
              href={slide.cta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_14px_40px_-12px_rgba(37, 99, 235,0.8)] transition-transform hover:-translate-y-0.5"
            >
              {slide.cta.label}
              <svg className="size-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            {index === 0 && (
              <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/5">
                Our work
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Bottom slide navigator */}
      <div className="relative border-t border-white/10 bg-[#070c17]/50 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-stretch gap-6 px-6 lg:px-10">
          <div className="grid flex-1 grid-cols-4" role="tablist" aria-label="Choose slide">
            {slides.map((s, i) => (
              <button
                key={s.nav}
                type="button"
                role="tab"
                aria-selected={i === index}
                onClick={() => setIndex(i)}
                className={`group relative py-6 pr-4 text-left transition-colors ${i === index ? "text-white" : "text-white/45 hover:text-white/80"}`}
              >
                <span className="absolute inset-x-0 top-0 h-0.5 bg-white/10">
                  {i === index && (
                    <span
                      key={`p-${index}`}
                      onAnimationEnd={autoNext}
                      className="slide-progress block h-full bg-gradient-to-r from-blue-400 to-sky-400"
                      style={{ ["--slide-duration" as string]: `${SLIDE_MS}ms` }}
                    />
                  )}
                </span>
                <span className="block font-mono text-xs">{pad(i + 1)}</span>
                <span className="mt-1 hidden text-sm font-semibold md:block">{s.nav}</span>
              </button>
            ))}
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <ArrowBtn dir="prev" onClick={() => go(-1)} />
            <ArrowBtn dir="next" onClick={() => go(1)} />
          </div>
        </div>
      </div>
    </section>
  );
}
