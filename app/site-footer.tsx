import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { NewsletterForm } from "./newsletter-form";
import { industries } from "./site-data";
import { servicePages } from "./services-data";
import type { PageKey } from "./site-header";

type SiteFooterProps = {
  current?: PageKey;
};

const socials = [
  {
    label: "X (formerly Twitter)",
    href: "https://x.com",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "GitHub",
    href: "https://github.com",
    path: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
];

export function SiteFooter({ current = "home" }: SiteFooterProps) {
  const href = (section: string) => (current === "home" ? `#${section}` : `/#${section}`);

  const columns = [
    { title: "Services", links: servicePages.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
    { title: "Industries", links: [...industries.slice(0, 5).map((ind, i) => ({ label: ind.name, href: `/industries#industry-${i}` })), { label: "All industries", href: "/industries" }] },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Case studies", href: current === "home" ? "#case-studies" : "/work" },
        { label: "Our work", href: "/work" },
        { label: "Insights", href: href("insights") },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="bg-[#070c17] text-slate-400">
      {/* Newsletter band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Stay ahead of what&apos;s next</h2>
            <p className="mt-1 text-sm">Engineering and AI insights from our team, straight to your inbox.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <Link href={current === "home" ? "#top" : "/"} className="inline-flex items-center gap-2.5">
            <BrandMark className="size-7 text-white" />
            <span className="font-display text-lg font-bold tracking-tight text-white">CoDrift Labs</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            A software engineering company building web platforms, mobile apps, cloud infrastructure and AI solutions for startups and ambitious businesses.
          </p>
          <a href="mailto:hello@codriftlabs.com" className="mt-6 inline-block font-display text-lg font-semibold text-white hover:text-blue-300">
            hello@codriftlabs.com
          </a>
          <div className="mt-6 flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-10 place-content-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-white/40 hover:bg-white hover:text-[#070c17]"
              >
                <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">{col.title}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs sm:flex-row lg:px-10">
          <span>
            © {new Date().getFullYear()} CoDrift Labs. All rights reserved.
            <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy policy</Link>
          </span>
          <span className="text-slate-500">Web · Mobile · Cloud · AI</span>
        </div>
      </div>
    </footer>
  );
}
