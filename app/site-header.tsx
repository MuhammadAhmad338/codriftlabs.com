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
    <header className={`${current === "home" ? "fixed lg:absolute" : "sticky"} inset-x-0 top-0 z-50 h-[64px] w-full border-b border-ink/10 bg-paper/95 backdrop-blur-xl lg:h-[72px]`}>
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center px-4 sm:px-5 lg:px-[5vw]">
        <Link className="inline-flex min-w-0 items-center gap-2.5 whitespace-nowrap text-[15px] font-bold tracking-[-.04em] sm:gap-3 sm:text-lg" href={homeHref} aria-label="CoDrift Labs home">
          <BrandMark />
          <span>CoDrift Labs</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-8 text-[13px] font-semibold lg:flex" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link className={`transition-colors hover:text-coral ${current === "work" && item.href === "/work" ? "text-coral" : ""}`} href={item.href} key={item.label}>{item.label}</Link>
          ))}
        </nav>

        <Link className="ml-8 hidden min-h-[43px] items-center justify-center gap-3 bg-ink px-5 text-[11px] font-bold uppercase tracking-[.06em] text-white transition-colors hover:bg-coral lg:inline-flex" href="/#contact">Start a project <span aria-hidden="true">↗</span></Link>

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
