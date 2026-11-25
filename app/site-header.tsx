"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "./brand-mark";
import { industries } from "./site-data";
import { servicePages } from "./services-data";
import { ServiceIcon } from "./services/illustrations";

export type PageKey = "home" | "work" | "services" | "industries" | "about" | "contact" | "privacy";

type SiteHeaderProps = {
  current?: PageKey;
};

type MenuId = "services" | "industries" | "company" | null;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function SiteHeader({ current = "home" }: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuId>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const href = (section: string) => (current === "home" ? `#${section}` : `/#${section}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const solid = scrolled || openMenu !== null || mobileOpen;

  const hoverOpen = (id: MenuId) => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(id);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };
  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const activeMenu: MenuId =
    current === "services" ? "services" : current === "industries" ? "industries" : current === "about" || current === "contact" ? "company" : null;
  const triggerClass = (id: MenuId) =>
    `inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${
      solid
        ? openMenu === id || (id !== null && activeMenu === id)
          ? "bg-slate-100 text-[#0b1220]"
          : "text-slate-700 hover:bg-slate-100 hover:text-[#0b1220]"
        : openMenu === id || (id !== null && activeMenu === id)
          ? "bg-white/10 text-white"
          : "text-white/85 hover:bg-white/10 hover:text-white"
    }`;

  const companyLinks = [
    { label: "About us", href: "/about", body: "Who we are and how we think" },
    { label: "How we work", href: "/about#process", body: "Our delivery approach" },
    { label: "Our work", href: "/work", body: "Products we've shipped" },
    { label: "Contact", href: "/contact", body: "Start a conversation" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility strip */}
      <div
        className={`hidden overflow-hidden text-xs transition-[height,opacity] duration-300 lg:block ${
          scrolled ? "h-0 border-b-0 opacity-0" : "h-9 border-b border-white/10 opacity-100"
        } bg-[#070c17] text-white/70`}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 lg:px-10">
          <span>Software engineering &amp; AI solutions for ambitious businesses</span>
          <div className="flex items-center gap-5">
            <Link href={current === "home" ? "#case-studies" : "/work"} className="transition-colors hover:text-white">Case studies</Link>
            <Link href="/about" className="transition-colors hover:text-white">About</Link>
            <a href="mailto:hello@codriftlabs.com" className="transition-colors hover:text-white">hello@codriftlabs.com</a>
          </div>
        </div>
      </div>

      <div
        ref={navRef}
        className={`relative border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solid ? "border-slate-200 bg-white shadow-[0_8px_30px_-12px_rgba(11,18,32,0.18)]" : "border-white/10 bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-10" aria-label="Main">
          <Link href={current === "home" ? "#top" : "/"} onClick={close} className="flex items-center gap-2.5" aria-label="CoDrift Labs home">
            <BrandMark className={`size-7 transition-colors ${solid ? "text-[#0b1220]" : "text-white"}`} />
            <span className={`font-display text-lg font-bold tracking-tight transition-colors ${solid ? "text-[#0b1220]" : "text-white"}`}>
              CoDrift Labs
            </span>
          </Link>

          {/* Desktop menu */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            <li onMouseEnter={hoverOpen("services")} onMouseLeave={hoverClose}>
              <button type="button" className={triggerClass("services")} aria-expanded={openMenu === "services"} onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}>
                Services <Chevron open={openMenu === "services"} />
              </button>
            </li>
            <li onMouseEnter={hoverOpen("industries")} onMouseLeave={hoverClose}>
              <button type="button" className={triggerClass("industries")} aria-expanded={openMenu === "industries"} onClick={() => setOpenMenu(openMenu === "industries" ? null : "industries")}>
                Industries <Chevron open={openMenu === "industries"} />
              </button>
            </li>
            <li>
              <Link href="/work" aria-current={current === "work" ? "page" : undefined} className={triggerClass(null) + (current === "work" ? (solid ? " !bg-slate-100 !text-[#0b1220]" : " !bg-white/10 !text-white") : "")}>
                Our work
              </Link>
            </li>
            <li>
              <Link href={href("insights")} className={triggerClass(null)}>Insights</Link>
            </li>
            <li onMouseEnter={hoverOpen("company")} onMouseLeave={hoverClose}>
              <button type="button" className={triggerClass("company")} aria-expanded={openMenu === "company"} onClick={() => setOpenMenu(openMenu === "company" ? null : "company")}>
                Company <Chevron open={openMenu === "company"} />
              </button>
            </li>
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(37, 99, 235,0.6)] transition-transform hover:-translate-y-0.5"
            >
              Get in touch
              <Arrow className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            className={`grid size-11 place-content-center gap-1.5 rounded-full border transition-colors lg:hidden ${
              solid ? "border-slate-200 text-[#0b1220]" : "border-white/20 text-white"
            }`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span className={`block h-0.5 w-5 rounded bg-current transition-transform ${mobileOpen ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 rounded bg-current transition-transform ${mobileOpen ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </nav>

        {/* Mega panels */}
        {openMenu && (
          <div
            className="absolute inset-x-0 top-full hidden border-b border-slate-200 bg-white shadow-[0_30px_60px_-20px_rgba(11,18,32,0.25)] lg:block"
            onMouseEnter={hoverOpen(openMenu)}
            onMouseLeave={hoverClose}
          >
            <div className="animate-fade-in mx-auto max-w-7xl px-10 py-10">
              {openMenu === "services" && (
                <div className="grid grid-cols-12 gap-10">
                  <div className="col-span-9">
                    <div className="grid grid-cols-3 gap-2">
                      {servicePages.map((sv) => (
                        <Link key={sv.slug} href={`/services/${sv.slug}`} onClick={close} className="group flex items-start gap-4 rounded-2xl p-4 transition-colors hover:bg-slate-50">
                          <span className="grid size-11 shrink-0 place-content-center rounded-xl bg-blue-50 text-[#2563eb] transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                            <ServiceIcon kind={sv.illustration} className="size-5" />
                          </span>
                          <span>
                            <span className="flex items-center gap-1.5 font-display text-[15px] font-bold text-[#0b1220] group-hover:text-[#2563eb]">
                              {sv.name}
                              <Arrow className="size-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-slate-500">{sv.short}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 border-t border-slate-100 px-4 pt-4">
                      <Link href="/services" onClick={close} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb]">
                        View all services <Arrow />
                      </Link>
                    </div>
                  </div>
                  <Link href="/services/ai-solutions" onClick={close} className="bg-hero group relative col-span-3 flex flex-col justify-end overflow-hidden rounded-2xl p-6 text-white">
                    <div aria-hidden="true" className="grid-lines absolute inset-0" />
                    <div className="relative">
                      <span className="grid size-11 place-content-center rounded-xl bg-brand-gradient"><ServiceIcon kind="ai" className="size-5" /></span>
                      <span className="mt-5 block text-[11px] font-semibold uppercase tracking-widest text-blue-300">AI-native delivery</span>
                      <p className="mt-2 font-display text-lg font-bold leading-snug">Put AI to work on your real business problems</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                        Explore AI solutions <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </div>
              )}

              {openMenu === "industries" && (
                <div className="grid grid-cols-12 gap-10">
                  <ul className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-1">
                    {industries.map((ind, i) => (
                      <li key={ind.name}>
                        <Link href={`/industries#industry-${i}`} onClick={close} className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50">
                          <span className="mt-1 size-2 shrink-0 rounded-full bg-brand-gradient" />
                          <span>
                            <span className="block font-display text-[15px] font-bold text-[#0b1220] group-hover:text-[#2563eb]">{ind.name}</span>
                            <span className="mt-0.5 line-clamp-1 block text-xs text-slate-500">{ind.examples.join(" · ")}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="col-span-4 rounded-2xl bg-slate-50 p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#2563eb]">Domain experience</span>
                    <p className="mt-2 font-display text-lg font-bold text-[#0b1220]">Products shipped across {industries.length} industries</p>
                    <p className="mt-2 text-sm text-slate-500">See how we&apos;ve applied web, mobile and AI engineering to real business problems.</p>
                    <Link href="/industries" onClick={close} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb]">
                      All industries <Arrow />
                    </Link>
                  </div>
                </div>
              )}

              {openMenu === "company" && (
                <div className="grid grid-cols-4 gap-4">
                  {companyLinks.map((l) => (
                    <Link key={l.label} href={l.href} onClick={close} className="group rounded-2xl border border-slate-200 p-5 transition-all hover:-translate-y-0.5 hover:border-[#2563eb]/40 hover:shadow-lg">
                      <span className="flex items-center justify-between font-display text-[15px] font-bold text-[#0b1220]">
                        {l.label}
                        <Arrow className="size-4 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-[#2563eb]" />
                      </span>
                      <span className="mt-1 block text-sm text-slate-500">{l.body}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-nav" className="animate-fade-in max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-6 pb-8 lg:hidden">
            {(
              [
                { id: "services" as const, label: "Services", links: [...servicePages.map((sv) => ({ label: sv.name, href: `/services/${sv.slug}` })), { label: "All services", href: "/services" }] },
                { id: "industries" as const, label: "Industries", links: [...industries.map((ind, i) => ({ label: ind.name, href: `/industries#industry-${i}` })), { label: "All industries", href: "/industries" }] },
                { id: "company" as const, label: "Company", links: companyLinks },
              ]
            ).map((group) => (
              <div key={group.id} className="border-b border-slate-100">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left font-display text-base font-bold text-[#0b1220]"
                  aria-expanded={mobileSection === group.id}
                  onClick={() => setMobileSection(mobileSection === group.id ? null : group.id)}
                >
                  {group.label}
                  <Chevron open={mobileSection === group.id} />
                </button>
                {mobileSection === group.id && (
                  <ul className="space-y-1 pb-4">
                    {group.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href} onClick={close} className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link href="/work" onClick={close} className="block border-b border-slate-100 py-4 font-display text-base font-bold text-[#0b1220]">Our work</Link>
            <Link href={href("insights")} onClick={close} className="block border-b border-slate-100 py-4 font-display text-base font-bold text-[#0b1220]">Insights</Link>
            <Link href="/contact" onClick={close} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-3.5 text-sm font-semibold text-white">
              Get in touch <Arrow />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
