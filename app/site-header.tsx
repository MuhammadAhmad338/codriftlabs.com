"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "./brand-mark";

type SiteHeaderProps = {
  current?: "home" | "work";
};

const navigation = [
  { href: "/#services", label: "Services" },
  { href: "/#ai", label: "AI Solutions" },
  { href: "/work", label: "Work" },
  { href: "/#about", label: "About" },
];

export function SiteHeader({ current = "home" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const homeHref = current === "home" ? "#top" : "/";

  return (
    <header className={`${current === "home" ? "fixed lg:absolute" : "sticky"} inset-x-0 top-0 z-50 w-full border-b border-ink/10 bg-paper/90 backdrop-blur-xl`}>
      <div className="mx-auto flex h-[70px] w-full max-w-[1440px] items-center px-4 sm:px-5 lg:h-[78px] lg:px-[5vw]">
        <Link className="group inline-flex min-w-0 items-center gap-2.5 whitespace-nowrap text-[15px] font-bold tracking-[-.04em] sm:gap-3 sm:text-lg" href={homeHref} aria-label="CoDrift Labs home">
          <span className="grid size-8 place-items-center bg-ink text-coral transition-transform duration-300 group-hover:rotate-[-8deg] sm:size-9">
            <BrandMark className="size-5" />
          </span>
          <span>CoDrift Labs</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 rounded-full border border-ink/10 bg-cream/70 p-1 text-[12px] font-semibold lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link className={`rounded-full px-4 py-2 transition-colors hover:bg-paper hover:text-coral ${current === "work" && item.href === "/work" ? "bg-ink text-white hover:bg-ink hover:text-white" : ""}`} href={item.href} key={item.label}>{item.label}</Link>
          ))}
        </nav>

        <div className="ml-6 hidden items-center gap-4 lg:flex">
          <span className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[.08em] text-muted"><i className="size-1.5 rounded-full bg-lime" /> Open for work</span>
          <Link className="inline-flex min-h-[44px] items-center justify-center gap-3 bg-coral px-5 text-[11px] font-bold uppercase tracking-[.06em] text-white transition-colors hover:bg-ink" href="/#contact">Start a project <span aria-hidden="true">↗</span></Link>
        </div>

        <button
          className="ml-auto grid size-10 place-content-center gap-1.5 border border-line transition-colors hover:border-coral sm:size-[42px] lg:hidden"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`h-px w-[18px] bg-ink transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-[18px] bg-ink transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="absolute inset-x-0 top-full grid border-b border-[#30343c] bg-ink px-5 py-2 text-white shadow-2xl lg:hidden" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link className="flex min-h-[52px] items-center justify-between border-b border-[#30343c] text-sm transition-colors last:border-0 hover:text-coral" href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>{item.label}<span aria-hidden="true">↗</span></Link>
          ))}
          <Link className="my-4 flex min-h-12 items-center justify-between bg-coral px-4 text-[11px] font-bold uppercase tracking-[.07em] text-white" href="/#contact" onClick={() => setMenuOpen(false)}>Start a project <span aria-hidden="true">↗</span></Link>
        </nav>
      )}
    </header>
  );
}
