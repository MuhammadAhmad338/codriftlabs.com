"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { industries } from "../site-data";

export function IndustriesTabs() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <ul className="lg:col-span-5" role="tablist" aria-label="Industries" aria-orientation="vertical">
        {industries.map((ind, i) => {
          const isActive = i === active;
          return (
            <li key={ind.name}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group flex w-full items-center justify-between border-b py-5 text-left transition-colors ${
                  isActive ? "border-[#2563eb] text-[#0b1220]" : "border-slate-200 text-slate-500 hover:text-[#0b1220]"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span className={`font-mono text-xs ${isActive ? "text-[#2563eb]" : "text-slate-400"}`}>0{i + 1}</span>
                  <span className="font-display text-lg font-bold sm:text-xl">{ind.name}</span>
                </span>
                <svg
                  className={`size-5 shrink-0 transition-all ${isActive ? "translate-x-0 text-[#2563eb] opacity-100" : "-translate-x-2 opacity-0"}`}
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="lg:col-span-7" role="tabpanel">
        <div key={current.name} className="animate-fade-in overflow-hidden rounded-3xl bg-[#0b1220] text-white shadow-2xl lg:sticky lg:top-28">
          <div className="relative aspect-[16/9]">
            <Image src={current.image} alt={current.name} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 700px" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/20 to-transparent" />
          </div>
          <div className="p-7 sm:p-9">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{current.name}</h3>
            <p className="mt-3 leading-relaxed text-slate-300">{current.description}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex flex-wrap gap-2">
                {current.examples.map((ex) => (
                  <span key={ex} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                    {ex}
                  </span>
                ))}
              </div>
              <Link href="/work" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 hover:text-white">
                View projects →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
