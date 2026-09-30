"use client"
import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "./brand-mark";

type SiteHeaderProps = {
  current?: "home" | "work";
};

export function SiteHeader({ current = "home" }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const [bannerVisible, setBannerVisible] = useState(true);
  const homeHref = current === "home" ? "#top" : "/";
  const sectionHref = (section: string) =>
    current === "home" ? `#${section}` : `/#${section}`;
  const workHref = current === "work" ? "/work" : "#featured-work";

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full transition-all">
      {/* Top Announcement Banner (World Labs signature) */}
      {bannerVisible && (
        <div className="relative z-50 flex items-center justify-center gap-2 sm:gap-3 bg-[#111317] px-10 sm:px-4 py-2.5 text-[11px] sm:text-xs text-white">
          <span className="font-normal text-gray-200 text-center leading-snug">
            <span className="hidden sm:inline">
              Helping Businesses Build Web, Mobile, SaaS and Cloud Solutions
            </span>
            <span className="sm:hidden">
              Helping Businesses Build Web, Mobile, SaaS & Cloud Solutions
            </span>
          </span>
          <a
            href={sectionHref("research")}
            className="shrink-0 inline-flex items-center rounded-full bg-white px-2.5 sm:px-3 py-0.5 text-[11px] sm:text-xs font-medium text-black transition-all hover:bg-gray-100"
          >
            Learn more
          </a>
          <button
            onClick={() => setBannerVisible(false)}
            aria-label="Close notification"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Navbar */}
      <nav className="border-b border-black/[0.06] bg-[#f9f9fb]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <Link
            className="group flex items-center gap-2.5 font-sans text-lg font-semibold tracking-tight text-[#111111]"
            href={homeHref}
            aria-label="CoDrift Labs home"
          >
            <BrandMark className="size-6 text-[#111111]" />
            <span className="tracking-[-0.02em]">CoDrift Labs</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-8 lg:flex">
            <Link
              href={sectionHref("about")}
              className="text-sm font-normal text-[#555c66] transition-colors hover:text-[#111111]"
            >
              About
            </Link>
            <Link
              href={sectionHref("services")}
              className="text-sm font-normal text-[#555c66] transition-colors hover:text-[#111111]"
            >
              Services
            </Link>
            <Link
              href={workHref}
              className="text-sm font-normal text-[#555c66] transition-colors hover:text-[#111111]"
            >
              Work
            </Link>
            <Link
              href={sectionHref("research")}
              className="text-sm font-normal text-[#555c66] transition-colors hover:text-[#111111]"
            >
              Insights
            </Link>
            <Link
              href={sectionHref("contact")}
              className="text-sm font-normal text-[#555c66] transition-colors hover:text-[#111111]"
            >
              Contact
            </Link>
          </div>

          {/* Desktop Right CTA Button */}
          <div className="hidden items-center lg:flex">
            <Link
              href={sectionHref("contact")}
              className="inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white transition-all hover:bg-black/80 active:scale-98"
            >
              Start a Project
              <svg
                className="ml-1.5 size-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="m12 16 4-4-4-4" />
                <path d="M8 12h8" />
              </svg>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              className="grid size-9 place-content-center rounded-md border border-black/10 text-gray-900 transition-colors hover:bg-black/5"
              type="button"
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={`block h-0.5 w-4 bg-current transition-transform ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`block h-0.5 w-4 bg-current transition-transform mt-1 ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-b border-black/10 bg-white px-6 py-6 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-4">
              <Link
                className="text-base font-medium text-gray-800 hover:text-black"
                href={sectionHref("about")}
                onClick={() => setMenuOpen(false)}
              >
                About
              </Link>
              <Link
                className="text-base font-medium text-gray-800 hover:text-black"
                href={sectionHref("services")}
                onClick={() => setMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                className="text-base font-medium text-gray-800 hover:text-black"
                href={workHref}
                onClick={() => setMenuOpen(false)}
              >
                Work
              </Link>
              <Link
                className="text-base font-medium text-gray-800 hover:text-black"
                href={sectionHref("research")}
                onClick={() => setMenuOpen(false)}
              >
                Insights
              </Link>
              <Link
                className="text-base font-medium text-gray-800 hover:text-black"
                href={sectionHref("contact")}
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-3 text-sm font-medium text-white"
                href={sectionHref("contact")}
                onClick={() => setMenuOpen(false)}
              >
                Start a Project →
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
