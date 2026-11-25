"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { caseStudies } from "../site-data";

function NavButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous case study" : "Next case study"}
      className="grid size-12 place-content-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#0b1220]"
    >
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
      </svg>
    </button>
  );
}

export function CaseCarousel() {
  const [index, setIndex] = useState(0);
  const total = caseStudies.length;
  const cs = caseStudies[index];
  const go = (d: number) => setIndex((i) => (i + d + total) % total);

  return (
    <div>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14" aria-live="polite">
        <div key={`img-${index}`} className="animate-fade-in relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#0c1426] shadow-2xl lg:col-span-7">
          <Image src={cs.image} alt={cs.title} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 720px" />
        </div>

        <div key={`txt-${index}`} className="animate-fade-in lg:col-span-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-300">{cs.category}</span>
          <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{cs.title}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{cs.summary}</p>
          <ul className="mt-6 space-y-3">
            {cs.delivered.map((d) => (
              <li key={d} className="flex items-center gap-3 text-sm text-slate-200">
                <span className="grid size-6 shrink-0 place-content-center rounded-full bg-brand-gradient">
                  <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                {d}
              </li>
            ))}
          </ul>
          <Link href="/work" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
            <span className="border-b border-white/40 pb-0.5 group-hover:border-white">Read case study</span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      <div className="mt-12 flex items-center justify-between gap-6 border-t border-white/10 pt-8">
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm tabular-nums text-white">
            {String(index + 1).padStart(2, "0")} <span className="text-white/40">/ {String(total).padStart(2, "0")}</span>
          </span>
          <div className="hidden gap-1.5 sm:flex">
            {caseStudies.map((c, i) => (
              <button
                key={c.title}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${c.title}`}
                className={`h-1 rounded-full transition-all ${i === index ? "w-10 bg-white" : "w-5 bg-white/25 hover:bg-white/50"}`}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <NavButton dir="prev" onClick={() => go(-1)} />
          <NavButton dir="next" onClick={() => go(1)} />
        </div>
      </div>
    </div>
  );
}
