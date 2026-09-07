import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../projects";

export const metadata: Metadata = {
  title: "Our Work | CoDrift Labs",
  description: "Explore mobile products, AI tools, and digital experiences designed and built by CoDrift Labs.",
};

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /></span>;
}

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#f4f1ea] text-[#0a0d14]">
      <header className="sticky top-0 z-50 flex h-[74px] items-center justify-between border-b border-black/10 bg-[#f4f1ea]/90 px-5 backdrop-blur-xl md:h-[86px] md:px-[6vw]">
        <Link href="/" className="brand" aria-label="CoDrift Labs home"><Mark /><span>CoDrift Labs</span></Link>
        <nav className="hidden items-center gap-8 text-[13px] font-semibold md:flex" aria-label="Portfolio navigation">
          <Link href="/#services" className="transition-colors hover:text-[#ff5c45]">Services</Link>
          <Link href="/#ai" className="transition-colors hover:text-[#ff5c45]">AI Solutions</Link>
          <Link href="/work" className="text-[#ff5c45]">Work</Link>
          <Link href="/#about" className="transition-colors hover:text-[#ff5c45]">About</Link>
        </nav>
        <Link href="/#contact" className="flex min-h-11 items-center gap-3 bg-[#0a0d14] px-4 text-[10px] font-bold uppercase tracking-[.08em] text-white transition-colors hover:bg-[#ff5c45] md:px-5">Start a project <span>↗</span></Link>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-[#0c1019] px-5 pb-20 pt-20 text-white md:px-[6vw] md:pb-28 md:pt-28">
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:46px_46px]" />
        <div className="relative mx-auto max-w-[1500px]">
          <div className="mb-8 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-white/60"><span className="h-px w-6 bg-[#ff5c45]" />Selected work / 2023—2026</div>
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_380px]">
            <h1 className="max-w-5xl text-[clamp(54px,8.5vw,124px)] font-semibold leading-[.88] tracking-[-.075em]">Products made to <em className="font-serif font-normal text-[#ff5c45]">move.</em></h1>
            <div className="border-l border-white/20 pl-6">
              <p className="text-[16px] leading-7 text-white/60">A selection of mobile applications, AI-powered products, and purposeful digital experiences designed and engineered by CoDrift Labs.</p>
              <p className="mt-7 font-mono text-[10px] uppercase tracking-[.12em] text-[#c6ff43]">12 projects / One focused team</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.title} className="group flex min-w-0 flex-col transition-transform duration-300 hover:-translate-y-1">
              <div className="relative aspect-[16/10] overflow-hidden border border-black/15 bg-[#e7e3da]">
                <Image
                  src={project.image}
                  alt={`${project.title} mobile application interface showcase`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 400px"
                  priority={index === 0}
                  className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <span className="absolute right-3 top-3 grid size-9 place-items-center bg-[#0a0d14]/90 font-mono text-[8px] font-semibold text-white backdrop-blur">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-1 flex-col border-x border-b border-black/15 bg-[#fffdf8] p-5">
                <span className="font-mono text-[8px] font-bold tracking-[.12em] text-[#ff5c45]">{project.category}</span>
                <h2 className="mt-2 text-[26px] font-semibold tracking-[-.05em]">{project.title}</h2>
                <p className="mt-3 text-[12px] leading-5 text-[#686b70]">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">{project.tags.map((tag) => <span key={tag} className="border border-black/15 px-2.5 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[.04em]">{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-10 bg-[#ff5c45] px-5 py-20 text-white md:px-[6vw] md:py-28 lg:grid-cols-[1fr_auto] lg:items-end">
        <div><span className="font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-white/70">Your idea could be next</span><h2 className="mt-5 max-w-4xl text-[clamp(42px,6vw,86px)] font-semibold leading-[.95] tracking-[-.065em]">Let&apos;s build something worth showing.</h2></div>
        <Link href="/#contact" className="flex min-h-14 w-fit items-center gap-10 bg-[#0a0d14] px-7 text-[12px] font-bold uppercase tracking-[.07em] transition-transform hover:-translate-y-1">Start a project <span>↗</span></Link>
      </section>

      <footer className="flex flex-col gap-5 bg-[#080b11] px-5 py-8 font-mono text-[9px] uppercase tracking-[.06em] text-white/45 md:flex-row md:items-center md:justify-between md:px-[6vw]">
        <span>© 2026 CoDrift Labs. All rights reserved.</span><Link href="/">Back to homepage ↑</Link>
      </footer>
    </main>
  );
}
