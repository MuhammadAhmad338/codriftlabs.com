import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { projects } from "../projects";
import { SiteHeader } from "../site-header";

export const metadata: Metadata = {
  title: "Our Work | CoDrift Labs",
  description: "Explore mobile products, AI tools, and digital experiences designed and built by CoDrift Labs.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#f9f9fb] text-[#111111] antialiased">
      <SiteHeader current="work" />

      {/* Hero */}
      <section className="px-6 lg:px-10 pt-36 sm:pt-40 lg:pt-44 pb-14 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
            Selected work / 2023 — 2026
          </span>
          <h1 className="mt-3 font-heading text-5xl md:text-6xl lg:text-[80px] tracking-[-0.05em] leading-[1.05] text-[#111111]">
            Products made{" "}
            <span className="italic text-[#8792a2] font-normal">to move.</span>
          </h1>
          <p className="mt-5 text-base lg:text-lg text-[#6b7280] max-w-2xl leading-relaxed">
            A selection of mobile applications, AI-powered products, web platforms, and purposeful digital experiences designed and engineered by CoDrift Labs.
          </p>
        </div>
      </section>

      {/* Filter Tags */}
      <section className="px-6 lg:px-10 max-w-7xl mx-auto pb-12 sm:pb-14">
        <div className="flex flex-wrap items-center gap-2">
          {["All", "Mobile App", "Web App", "AI", "Product Design"].map((label) => (
            <span
              key={label}
              className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-medium text-gray-700 hover:border-black/30 hover:bg-white cursor-pointer transition-all"
            >
              {label}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 lg:px-10 pb-24 sm:pb-28 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-black/[0.08] bg-white overflow-hidden card-shadow-light transition-all duration-300 hover:shadow-lg hover:border-black/15 hover:scale-[1.01]"
            >
              {/* Image */}
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-5 lg:p-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                  {project.category}
                </span>
                <h2 className="font-heading text-xl lg:text-2xl text-[#111111] mt-1.5 tracking-tight">
                  {project.title}
                </h2>
                <p className="text-sm text-[#717784] mt-2 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 pt-4 border-t border-black/[0.06] flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-gray-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 pb-20 sm:pb-24 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#111317] text-white p-10 lg:p-16 text-center">
          <h2 className="font-heading text-3xl lg:text-5xl tracking-[-0.04em]">
            Your idea could be next
          </h2>
          <p className="mt-4 text-base text-gray-300 max-w-xl mx-auto">
            Let&apos;s build something worth showing. Tell us about your project and we&apos;ll get back to you within one business day.
          </p>
          <div className="mt-8">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-xs font-medium text-black transition-all hover:bg-gray-100 active:scale-98 shadow-md"
            >
              Start a project
              <svg
                className="ml-2 size-4"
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
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-10 py-12 sm:py-16 max-w-7xl mx-auto border-t border-black/[0.06]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <span className="font-semibold text-sm text-[#111111] tracking-tight">
              CoDrift Labs
            </span>
            <p className="text-xs text-gray-500 mt-1">
              Software engineering + AI systems for ambitious companies.
            </p>
          </div>
          <div className="flex gap-8 text-xs text-gray-500">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 text-xs uppercase tracking-wider">Explore</h3>
              <ul className="space-y-2">
                <li><a href="/#services" className="hover:text-gray-900 transition-colors">Services</a></li>
                <li><a href="/#featured-work" className="hover:text-gray-900 transition-colors">Work</a></li>
                <li><a href="/#about" className="hover:text-gray-900 transition-colors">About</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 text-xs uppercase tracking-wider">Connect</h3>
              <ul className="space-y-2">
                <li><a href="mailto:hello@codriftlabs.com" className="hover:text-gray-900 transition-colors">Email</a></li>
                <li><a href="/#contact" className="hover:text-gray-900 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-black/[0.06] text-center text-[11px] font-mono text-gray-400 uppercase tracking-wider">
          © 2026 CoDrift Labs. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
