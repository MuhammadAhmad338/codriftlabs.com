import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { PageHero } from "../ui";
import { CookieSettingsButton } from "../cookie-banner";

export const metadata: Metadata = {
  title: "Privacy Policy | CoDrift Labs",
  description: "How CoDrift Labs collects, uses and protects your information when you visit our website or get in touch.",
};

const LAST_UPDATED = "November 26, 2026";
const CONTACT_EMAIL = "hello@codriftlabs.com";

const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        CoDrift Labs (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a software engineering company. This policy explains what
        information we collect when you visit codriftlabs.com or contact us, how we use it, and the choices you have. If you have any questions,
        email us at <Email />.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>We keep the information we collect to a minimum:</p>
        <ul>
          <li>
            <strong>Contact form.</strong> When you send us a message, we collect your name, email address, company (if given), the type of project
            and the details you write.
          </li>
          <li>
            <strong>Newsletter.</strong> If you subscribe, we collect your email address.
          </li>
          <li>
            <strong>Emails you send us.</strong> If you email us directly, we receive your email address and whatever you include in the message.
          </li>
          <li>
            <strong>Technical data.</strong> Like most websites, our hosting provider automatically records basic request data such as your IP
            address, browser type, pages requested and the time of the request. This is used for security and to keep the site running.
          </li>
        </ul>
        <p>We do not ask for, and ask you not to send, sensitive personal information such as health, financial or identity documents.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To reply to your enquiry and discuss a possible project with you.</li>
        <li>To send you our newsletter, if you subscribed. Every email includes a way to unsubscribe.</li>
        <li>To keep the website secure, prevent abuse and fix problems.</li>
        <li>To meet legal or regulatory obligations.</li>
      </ul>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: (
      <>
        <p>
          We use a small amount of browser storage to make the site work. When you choose <em>Accept</em> or <em>Decline</em> on our cookie banner,
          we save that choice in your browser&apos;s local storage so we don&apos;t ask you again. This stays on your device and is not sent to us.
        </p>
        <p>
          We do not currently use advertising or third-party tracking cookies. If we add optional analytics in the future, they will only run after
          you choose <em>Accept</em>, and we will update this policy.
        </p>
        <p>
          <CookieSettingsButton className="font-semibold text-[#2563eb] hover:underline" />
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    body: (
      <>
        <p>We do not sell or rent your personal information. We only share it with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> who help us run our business, such as our website host (Vercel) and our email providers. They may
            only use your information to provide their service to us.
          </li>
          <li>
            <strong>Authorities</strong>, when we are required to by law or need to protect our rights, our users or the public.
          </li>
        </ul>
        <p>Some of these providers may store or process information outside your country. When this happens, we take reasonable steps to make sure it stays protected.</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiries and related correspondence for as long as needed to respond and, if we work together, for the length of our working
        relationship and any period the law requires afterwards. Newsletter addresses are kept until you unsubscribe. Hosting logs are kept by our
        provider for a limited period.
      </p>
    ),
  },
  {
    id: "security",
    title: "Keeping your information safe",
    body: (
      <p>
        The site is served over HTTPS and we limit access to personal information to the people who need it. No method of transmission or storage is
        completely secure, but we work to protect your information and will act quickly if a problem occurs.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>ask for a copy of the personal information we hold about you;</li>
          <li>ask us to correct or delete it;</li>
          <li>object to or restrict how we use it;</li>
          <li>withdraw consent at any time, for example by unsubscribing or changing your cookie preferences.</li>
        </ul>
        <p>
          To make a request, email <Email />. We will reply within 30 days. You also have the right to complain to your local data protection
          authority.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Our website and services are meant for businesses and are not directed at children under 16. We do not knowingly collect their information.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. When we do, we will change the &ldquo;last updated&rdquo; date at the top of this page.</p>,
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        For any question about this policy or your information, email <Email />.
      </p>
    ),
  },
];

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#2563eb] hover:underline">
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white text-[#0b1220]">
      <SiteHeader current="privacy" />

      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy policy" }]}
        eyebrow="Legal"
        title="Privacy policy"
        intro={`How we collect, use and protect your information. Last updated ${LAST_UPDATED}.`}
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-12 lg:px-10">
        <nav aria-label="On this page" className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">On this page</p>
            <ol className="mt-4 space-y-2.5 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-slate-600 transition-colors hover:text-[#2563eb]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="max-w-3xl lg:col-span-9">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-slate-200 py-10 first:pt-0 last:border-b-0">
              <h2 className="font-display text-2xl font-bold tracking-tight">{s.title}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-slate-600 [&_li]:pl-1 [&_strong]:text-[#0b1220] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}
        </article>
      </div>

      <SiteFooter current="privacy" />
    </main>
  );
}
