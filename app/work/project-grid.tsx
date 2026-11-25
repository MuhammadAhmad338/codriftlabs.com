"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "../projects";
import { Reveal } from "../reveal";

type Project = (typeof projects)[number];

const filters: { label: string; match: (p: Project) => boolean }[] = [
  { label: "All", match: () => true },
  { label: "Mobile App", match: (p) => p.tags.some((t) => t === "Mobile app") },
  { label: "Web App", match: (p) => p.tags.some((t) => t === "Web app" || t === "Web development") },
  { label: "AI & ML", match: (p) => p.tags.some((t) => t === "AI assistant" || t === "Machine learning") },
  { label: "Product Design", match: (p) => p.tags.some((t) => t === "Product design" || t === "UI/UX") },
];

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export function ProjectGrid() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = projects.filter(filters[active].match);
  const openProject = openIndex === null ? null : visible[openIndex];

  // Sync the native dialog with state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openProject && !dialog.open) dialog.showModal();
    if (!openProject && dialog.open) dialog.close();
  }, [openProject]);

  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length));

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.06] pb-6">
          <div className="no-scrollbar -mx-6 flex items-center gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter projects">
            {filters.map((f, idx) => {
              const count = projects.filter(f.match).length;
              const isActive = idx === active;
              return (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "border-[#0b1220] bg-[#0b1220] text-white shadow-sm"
                      : "border-black/10 bg-white text-gray-700 hover:border-black/25"
                  }`}
                >
                  {f.label}
                  <span className={`text-xs tabular-nums ${isActive ? "text-white/60" : "text-gray-400"}`}>{count}</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-gray-400" aria-live="polite">
            Showing {visible.length} of {projects.length}
          </span>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 sm:pb-28 lg:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visible.map((project, idx) => (
            <Reveal key={`${filters[active].label}-${project.title}`} delay={(idx % 3) * 80} className="h-full">
              <button
                type="button"
                onClick={() => setOpenIndex(idx)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-white text-left card-shadow-light transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.18)]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span className="absolute right-3 top-3 inline-flex translate-y-1 items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-black opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    View details
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#2563eb]">{project.category}</span>
                  <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#0b1220]">{project.title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#717784]">{project.description}</p>
                  <div className="min-h-4 flex-1" />
                  <div className="flex flex-wrap gap-1.5 border-t border-black/[0.06] pt-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setOpenIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpenIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto w-[min(64rem,calc(100%-2rem))] max-h-[calc(100dvh-2rem)] overflow-hidden rounded-3xl bg-white p-0 text-[#0b1220] shadow-2xl"
      >
        {openProject && openIndex !== null && (
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
            <div className="relative shrink-0 overflow-hidden bg-[#0c0e14]">
              <Image
                key={openProject.title}
                src={openProject.image}
                alt={openProject.title}
                width={openProject.width}
                height={openProject.height}
                className="animate-fade-in mx-auto max-h-[60dvh] w-auto object-contain"
                sizes="(max-width: 1024px) 100vw, 1024px"
              />
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close"
                className="absolute right-4 top-4 grid size-10 place-content-center rounded-full bg-white/90 text-black shadow-md backdrop-blur transition-colors hover:bg-white"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-xl">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2563eb]">{openProject.category}</span>
                  <h2 id="project-dialog-title" className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {openProject.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#717784] sm:text-base">{openProject.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {openProject.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-black/[0.05] px-3 py-1 text-xs font-medium text-gray-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/#contact"
                  className="group inline-flex shrink-0 items-center justify-center rounded-full bg-[#0b1220] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-black/85"
                >
                  Build something similar
                  <span aria-hidden="true" className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-black/30"
                >
                  <Chevron dir="left" /> Previous
                </button>
                <span className="font-mono text-xs tabular-nums text-gray-400">
                  {openIndex + 1} / {visible.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-black/30"
                >
                  Next <Chevron dir="right" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
