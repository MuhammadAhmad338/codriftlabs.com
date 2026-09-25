import Image from "next/image";
import { BrandMark } from "./brand-mark";
import { ContactForm } from "./contact-form";
import { projects } from "./projects";
import { SiteHeader } from "./site-header";

const services = [
  {
    number: "01",
    title: "Product engineering",
    description:
      "Scalable web platforms, mobile apps, and SaaS products engineered around your business model.",
    tags: ["Web development", "Mobile apps", "SaaS platforms"],
  },
  {
    number: "02",
    title: "Experience design",
    description:
      "Clear, conversion-focused interfaces and lean MVPs that move from idea to validated product quickly.",
    tags: ["UI/UX design", "MVP development", "Design systems"],
  },
  {
    number: "03",
    title: "Cloud & integrations",
    description:
      "Secure infrastructure, resilient APIs, and connected systems built to perform as you grow.",
    tags: ["AWS & cloud", "API integrations", "DevOps"],
  },
];

const aiSolutions = [
  [
    "A1",
    "AI chatbot development",
    "Conversational products that understand context and take action.",
  ],
  [
    "A2",
    "Agentic AI systems",
    "Goal-driven agents that plan, reason, and complete multi-step tasks.",
  ],
  [
    "A3",
    "Workflow automation",
    "AI-powered workflows that remove repetitive operational work.",
  ],
  [
    "A4",
    "LLM integrations",
    "Production-ready language model features inside your existing product.",
  ],
  [
    "A5",
    "OpenAI API integrations",
    "Secure, reliable implementation from prototype through scale.",
  ],
  [
    "A6",
    "RAG assistants",
    "Knowledge-base assistants grounded in your private business data.",
  ],
  [
    "A7",
    "Customer support agents",
    "Always-on service agents with smart escalation and reporting.",
  ],
  [
    "A8",
    "Sales qualification agents",
    "Automated lead research, qualification, routing, and follow-up.",
  ],
  [
    "A9",
    "Business automation",
    "Connected systems that turn complex internal processes into flows.",
  ],
  [
    "A10",
    "Custom AI for SaaS",
    "Defensible AI capabilities designed around your users and data.",
  ],
];

const technologies = [
  "Next.js",
  "TypeScript",
  "React",
  "React Native",
  "Node.js",
  "Python",
  "OpenAI",
  "LangChain",
  "AWS",
  "PostgreSQL",
  "Docker",
  "Vercel",
];
const process = [
  [
    "01",
    "Discover",
    "We clarify the problem, users, constraints, and commercial goal.",
  ],
  [
    "02",
    "Design",
    "We map the experience and turn complexity into a focused product system.",
  ],
  [
    "03",
    "Build",
    "We ship in visible weekly increments with quality engineered in from day one.",
  ],
  [
    "04",
    "Evolve",
    "We launch, learn from real use, and keep improving what creates value.",
  ],
];
const stats = [
  ["30+", "Products launched"],
  ["12", "Industries served"],
  ["4.9/5", "Partner satisfaction"],
  ["100%", "Senior delivery team"],
];

const sectionClass = "px-5 py-[90px] md:px-[6vw] md:py-[120px]";
const brandClass =
  "inline-flex items-center gap-2.5 whitespace-nowrap text-[15px] font-bold tracking-[-.04em] sm:gap-3 sm:text-lg";
const buttonClass =
  "inline-flex min-h-[54px] items-center justify-center gap-5 border border-transparent px-6 text-[13px] font-bold uppercase tracking-[.06em] transition duration-300 hover:-translate-y-0.5";
const textLinkClass =
  "inline-flex items-center gap-9 border-b border-current pb-1 text-[13px] font-bold uppercase tracking-[.05em]";
const eyebrowClass =
  "flex items-center gap-2.5 pt-2.5 font-mono text-[10px] font-semibold uppercase tracking-[.12em]";
const tagClass =
  "border border-line bg-white/35 px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[.05em]";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionIntro({
  eyebrow,
  title,
  body,
  light = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-[50px] grid items-start gap-7 md:mb-[72px] md:grid-cols-[minmax(170px,.38fr)_1fr] md:gap-10">
      <div className={`${eyebrowClass} ${light ? "text-[#d1d3d8]" : ""}`}>
        <span className="h-px w-[22px] bg-coral" />
        {eyebrow}
      </div>
      <div className="max-w-[850px]">
        <h2 className="text-[40px] leading-[1.04] font-semibold tracking-[-.06em] md:text-[clamp(39px,5vw,68px)]">
          {title}
        </h2>
        {body && (
          <p
            className={`mt-6 max-w-[670px] text-[17px] leading-[1.7] ${light ? "text-[#a7abb4]" : "text-muted"}`}
          >
            {body}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section
        className="relative grid min-h-0 grid-cols-1 gap-[42px] overflow-hidden bg-paper px-5 pt-[135px] [background-image:linear-gradient(90deg,rgba(10,13,20,.045)_1px,transparent_1px),linear-gradient(rgba(10,13,20,.045)_1px,transparent_1px)] [background-size:42px_42px] md:gap-[60px] md:px-[6vw] lg:min-h-[810px] lg:grid-cols-[minmax(0,1.05fr)_minmax(380px,.95fr)] lg:grid-rows-[1fr_auto] lg:pt-[185px]"
        id="top"
      >
        <div className="absolute inset-x-0 top-[74px] h-px bg-ink/10 lg:top-[86px]" />
        <div className="absolute -right-[180px] top-[70px] size-[500px] rounded-full bg-coral/15 blur-[80px]" />
        <div className="z-10 max-w-[700px] self-center animate-reveal motion-reduce:animate-none">
          <div className="mb-7 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[.09em]">
            <span className="size-[7px] rounded-full bg-coral shadow-[0_0_0_5px_rgba(255,92,69,.13)]" />
            Independent product studio / 2026
          </div>
          <h1 className="max-w-[850px] text-[clamp(51px,15.5vw,75px)] leading-[.92] font-semibold tracking-[-.074em] md:text-[clamp(56px,11vw,88px)] lg:text-[clamp(58px,7vw,108px)]">
            We build the software behind{" "}
            <em className="font-serif font-normal text-coral">
              what&apos;s next.
            </em>
          </h1>
          <p className="mt-7 mb-[38px] max-w-[610px] text-base leading-[1.65] text-[#484b50] md:mt-9 md:text-[clamp(17px,1.4vw,20px)]">
            CoDrift Labs helps ambitious companies launch digital products,
            automate operations, and put AI to work where it matters.
          </p>
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <a
              className={`${buttonClass} bg-coral text-white hover:bg-[#f44932]`}
              href="#contact"
            >
              Build with us <Arrow />
            </a>
            <a className={textLinkClass} href="/work">
              View our work <Arrow />
            </a>
          </div>
        </div>
        <div
          className="relative z-10 min-h-[390px] self-center overflow-hidden border border-ink/20 bg-cream/75 shadow-[14px_14px_0_rgba(10,13,20,.06)] animate-reveal [animation-delay:.12s] motion-reduce:animate-none md:min-h-[480px] lg:min-h-[510px]"
          aria-label="Connected AI systems illustration"
        >
          <div className="absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between border-b border-ink/15 px-4 font-mono text-[8px] tracking-[.12em]">
            <span>SYSTEM / ONLINE</span>
            <span className="text-coral">
              <i className="mr-1.5 inline-block size-1.5 animate-signal rounded-full bg-coral motion-reduce:animate-none" />
              LIVE
            </span>
          </div>
          <div className="absolute top-1/2 left-1/2 size-[210px] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-ink/15 motion-reduce:animate-none sm:size-[320px]">
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-coral" />
          </div>
          <div className="absolute top-1/2 left-1/2 size-[310px] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-ink/10 [animation-direction:reverse] [animation-duration:34s] motion-reduce:animate-none sm:size-[470px]">
            <span className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full bg-blue" />
          </div>
          <div className="absolute top-1/2 left-1/2 grid size-[110px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/20 bg-ink text-center text-white shadow-[0_18px_60px_rgba(10,13,20,.18)] sm:size-[132px]">
            <BrandMark className="block size-9 text-coral" />
            <small className="font-mono text-[6px] leading-[1.5] tracking-[.13em] text-[#8e939d]">
              INTELLIGENCE
              <br />
              CORE
            </small>
          </div>
          <div className="absolute top-[15%] right-[8%] border border-ink/15 bg-white/80 px-3 py-2.5 shadow-[5px_5px_0_rgba(10,13,20,.06)] backdrop-blur-sm">
            <span className="block font-mono text-[7px] font-semibold uppercase tracking-[.12em] text-muted">Signal strength</span>
            <strong className="mt-1 block text-lg leading-none tracking-[-.06em]">98.7%</strong>
          </div>
          <div className="absolute top-[24%] left-[4%] bg-cream px-2 py-2 font-mono text-[7px] font-semibold tracking-[.08em] shadow-[5px_5px_0_rgba(10,13,20,.07)] sm:top-[26%] sm:left-[8%] sm:px-3 sm:text-[8px]">
            <span className="mr-2 text-coral">01</span>PRODUCT
          </div>
          <div className="absolute top-[30%] right-[3%] bg-cream px-2 py-2 font-mono text-[7px] font-semibold tracking-[.08em] shadow-[5px_5px_0_rgba(10,13,20,.07)] sm:right-[5%] sm:px-3 sm:text-[8px]">
            <span className="mr-2 text-coral">02</span>AUTOMATION
          </div>
          <div className="absolute bottom-[20%] left-[4%] bg-cream px-2 py-2 font-mono text-[7px] font-semibold tracking-[.08em] shadow-[5px_5px_0_rgba(10,13,20,.07)] sm:bottom-[22%] sm:left-[11%] sm:px-3 sm:text-[8px]">
            <span className="mr-2 text-coral">03</span>INTELLIGENCE
          </div>
          <div className="absolute right-[5%] bottom-[19%] border border-ink/15 bg-ink px-3 py-2.5 text-white shadow-[5px_5px_0_rgba(10,13,20,.1)] sm:right-[9%] sm:bottom-[22%]">
            <span className="block font-mono text-[7px] font-semibold uppercase tracking-[.12em] text-white/45">Active flows</span>
            <strong className="mt-1 block text-lg leading-none tracking-[-.06em] text-lime">24 / 24</strong>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-between border-t border-ink/15 px-5 font-mono text-[7px] font-semibold tracking-[.12em] text-muted">
            <span>DESIGN</span>
            <i className="mx-3 h-px flex-1 bg-line" />
            <span>BUILD</span>
            <i className="mx-3 h-px flex-1 bg-line" />
            <span>SCALE</span>
          </div>
        </div>
        <div className="flex min-h-[100px] flex-col items-start justify-center gap-7 border-t border-ink/15 py-7 font-mono text-[10px] font-semibold uppercase tracking-[.1em] lg:col-span-2 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <span className="text-muted">
            Built for teams that refuse to stand still
          </span>
          <div className="flex w-full flex-wrap justify-between gap-5 text-[8px] text-[#7c7c79] sm:text-[10px] lg:w-auto lg:gap-[clamp(24px,5vw,80px)]">
            <b>STARTUPS</b>
            <b>SAAS</b>
            <b>ENTERPRISE</b>
            <b>VENTURES</b>
          </div>
        </div>
      </section>

      <section className={`${sectionClass} bg-cream`} id="about">
        <SectionIntro
          eyebrow="About CoDrift"
          title="Small team. Senior thinking. Serious momentum."
        />
        <div className="grid gap-11 border-t border-line pt-[52px] md:grid-cols-[1.35fr_1fr] md:gap-[10vw]">
          <p className="max-w-[770px] text-[30px] leading-[1.18] tracking-[-.045em] md:text-[clamp(30px,3.5vw,50px)]">
            We&apos;re a software engineering and AI studio for companies
            building their next advantage—not just their next feature.
          </p>
          <div>
            <p className="mb-8 text-base leading-[1.75] text-muted">
              From first prototype to production scale, our strategists,
              designers, and engineers work as one focused team. We translate
              complex ideas into products people understand and systems
              businesses can rely on.
            </p>
            <a href="#process" className={`${textLinkClass} gap-5`}>
              How we work <Arrow />
            </a>
          </div>
        </div>
        <div
          className="mt-[65px] grid grid-cols-2 border-y border-line md:mt-[95px] md:grid-cols-4"
          aria-label="Company statistics"
        >
          {stats.map(([value, label], index) => (
            <div
              className={`border-line px-3 py-6 md:px-[30px] md:py-8 ${index % 2 === 0 ? "border-r" : ""} ${index < 2 ? "border-b md:border-b-0" : ""} ${index < 3 ? "md:border-r" : ""} ${index === 0 || index === 2 ? "md:pl-0" : ""}`}
              key={label}
            >
              <strong className="block text-[31px] leading-none tracking-[-.05em] md:text-[clamp(31px,3vw,48px)]">
                {value}
              </strong>
              <span className="mt-3 block text-xs text-muted">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${sectionClass} bg-paper`} id="services">
        <SectionIntro
          eyebrow="What we build"
          title="From blank page to category-defining product."
          body="Strategy, design, engineering, and AI expertise—assembled around the outcome you need."
        />
        <div className="border-t border-ink">
          {services.map((service) => (
            <article
              className="grid min-h-[205px] grid-cols-[30px_minmax(0,1fr)_36px] items-center gap-x-[15px] gap-y-5 border-b border-line py-7 transition-colors duration-300 hover:bg-cream min-[821px]:grid-cols-[45px_minmax(0,1fr)_minmax(0,1fr)_40px] min-[821px]:gap-x-[30px] min-[821px]:py-0 min-[1051px]:grid-cols-[70px_minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,.9fr)_44px]"
              key={service.number}
            >
              <span className="col-start-1 row-start-1 self-start pt-2 font-mono text-[10px] font-semibold text-coral min-[821px]:pt-9">
                {service.number}
              </span>
              <h3 className="col-start-2 row-start-1 min-w-0 text-[clamp(25px,2.3vw,36px)] font-semibold tracking-[-.04em]">
                {service.title}
              </h3>
              <p className="col-start-2 col-end-4 row-start-2 min-w-0 text-sm leading-[1.7] text-muted min-[821px]:col-start-3 min-[821px]:col-end-4 min-[821px]:row-start-1">
                {service.description}
              </p>
              <div className="col-start-2 col-end-4 row-start-3 flex min-w-0 flex-wrap gap-[7px] min-[821px]:col-start-2 min-[821px]:col-end-4 min-[821px]:row-start-2 min-[821px]:pb-7 min-[1051px]:col-start-4 min-[1051px]:col-end-5 min-[1051px]:row-start-1 min-[1051px]:pb-0">
                {service.tags.map((tag) => (
                  <span className={tagClass} key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a
                className="col-start-3 row-start-1 grid size-[42px] place-items-center border border-line transition-colors hover:border-coral hover:bg-coral hover:text-white min-[821px]:col-start-4 min-[1051px]:col-start-5"
                href="#contact"
                aria-label={`Discuss ${service.title}`}
              >
                <Arrow />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${sectionClass} relative overflow-hidden bg-night text-white`}
        id="ai"
      >
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.055)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <div className="relative z-10">
          <SectionIntro
            eyebrow="AI Solutions"
            title="Turn AI potential into business performance."
            body="We design intelligent systems that understand your context, connect your tools, and move work forward—with your team in control."
            light
          />
          <div className="mb-[65px] grid border border-[#333947] bg-[#101622] md:grid-cols-[1.25fr_.75fr]">
            <div className="border-b border-[#333947] md:border-r md:border-b-0">
              <div className="flex h-[45px] items-center gap-[7px] border-b border-[#333947] px-4">
                <span className="size-[7px] rounded-full bg-coral" />
                <span className="size-[7px] rounded-full bg-[#555b67]" />
                <span className="size-[7px] rounded-full bg-[#555b67]" />
                <b className="ml-3 font-mono text-[8px] tracking-[.12em] text-[#858b96]">
                  CODRIFT / AGENT CONSOLE
                </b>
              </div>
              <div className="p-[18px] md:p-[27px]">
                {[
                  ["01", "objective", "Qualify inbound opportunity"],
                  ["02", "context", "CRM + product analytics + email"],
                ].map(([number, key, value]) => (
                  <div
                    className="grid min-h-14 grid-cols-[25px_72px_1fr] items-center border-b border-[#252b37] text-[#9da2ac] md:grid-cols-[30px_100px_1fr]"
                    key={number}
                  >
                    <span className="font-mono text-[9px] text-[#525966]">
                      {number}
                    </span>
                    <code className="text-[11px] text-blue">{key}</code>
                    <p className="font-mono text-[9px] md:text-xs">{value}</p>
                  </div>
                ))}
                <div className="-mx-3 grid min-h-14 grid-cols-[25px_72px_1fr] items-center border-b border-[#252b37] bg-coral/5 px-3 text-white md:grid-cols-[30px_100px_1fr]">
                  <span className="font-mono text-[9px] text-[#525966]">
                    03
                  </span>
                  <code className="text-[11px] text-coral">action</code>
                  <p className="font-mono text-[9px] md:text-xs">
                    Research → score → personalize
                  </p>
                </div>
                <div className="pt-6 font-mono text-[10px] text-lime">
                  <i className="mr-2.5 inline-block size-[7px] animate-signal rounded-full bg-lime motion-reduce:animate-none" />
                  Agent reasoning in real time...
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center px-6 py-9 md:p-12">
              <span className="font-mono text-[9px] font-semibold tracking-[.11em] text-[#777e8b]">
                BUILT FOR REAL WORK
              </span>
              <p className="my-[30px] text-xl leading-[1.6] text-[#a7abb4]">
                AI that doesn&apos;t just answer.
                <br />
                <strong className="font-semibold text-white">
                  AI that gets things done.
                </strong>
              </p>
              <a
                className={`${buttonClass} bg-coral text-white hover:bg-[#f44932]`}
                href="#contact"
              >
                Build with AI <Arrow />
              </a>
            </div>
          </div>
          <div className="grid border-t border-[#343946] md:grid-cols-2">
            {aiSolutions.map(([number, title, description], index) => (
              <article
                className={`grid min-h-[145px] grid-cols-[46px_1fr_auto] items-start gap-5 border-b border-[#343946] py-[30px] pr-[26px] ${index % 2 ? "md:pl-[30px]" : "md:border-r"}`}
                key={number}
              >
                <span className="pt-1.5 font-mono text-[9px] font-semibold text-coral">
                  {number}
                </span>
                <div>
                  <h3 className="mb-2 text-lg font-semibold tracking-[-.025em]">
                    {title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#858b96]">
                    {description}
                  </p>
                </div>
                <span className="text-lg text-[#555d69]">
                  <Arrow />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${sectionClass} bg-cream`} id="why-us">
        <SectionIntro
          eyebrow="Why CoDrift"
          title="Your product deserves a team that sees the whole system."
        />
        <div className="grid border border-line md:grid-cols-[1.25fr_1fr]">
          <article className="relative min-h-[440px] border-b border-line bg-paper p-[27px] md:row-span-2 md:min-h-[560px] md:border-r md:border-b-0 md:p-[34px]">
            <div className="font-mono text-[9px] font-semibold tracking-[.08em] text-muted">
              01 / 04
            </div>
            <div className="absolute top-[42px] right-10 grid size-[90px] place-items-center rounded-full bg-white text-3xl text-coral shadow-[0_14px_40px_rgba(20,22,26,.08)]">
              ✶
            </div>
            <h3 className="mt-[240px] max-w-[420px] text-[clamp(24px,2.5vw,38px)] leading-[1.1] font-semibold tracking-[-.045em] md:mt-[295px]">
              Business-first engineering
            </h3>
            <p className="mt-5 max-w-[480px] text-sm leading-[1.7] text-muted">
              Every technical decision starts with the value it should
              create—for users and for your business.
            </p>
          </article>
          {[
            [
              "02 / 04",
              "Senior talent, directly involved",
              "The people in the room are the people doing the work. Less translation, better decisions, faster progress.",
            ],
            [
              "03 / 04",
              "Built to evolve",
              "Clean architecture and thoughtful foundations keep today's launch from becoming tomorrow's limitation.",
            ],
            [
              "04 / 04",
              "Clarity at every step",
              "Weekly demos, honest communication, and visible progress keep everyone aligned from day one.",
            ],
          ].map(([number, title, description], index) => (
            <article
              className={`min-h-[280px] p-[27px] md:p-[34px] ${index < 2 ? "border-b border-line" : ""}`}
              key={number}
            >
              <div className="font-mono text-[9px] font-semibold tracking-[.08em] text-muted">
                {number}
              </div>
              <h3 className="mt-[60px] max-w-[420px] text-[clamp(24px,2.5vw,38px)] leading-[1.1] font-semibold tracking-[-.045em]">
                {title}
              </h3>
              <p className="mt-5 max-w-[480px] text-sm leading-[1.7] text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${sectionClass} bg-paper`} id="work">
        <SectionIntro
          eyebrow="Featured work"
          title="Digital products that create measurable movement."
          body="A look at the kinds of complex product and AI challenges we solve."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project, index) => (
            <article
              className="group overflow-hidden border border-line bg-cream transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(20,22,26,.08)]"
              key={project.title}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#e7e3da]">
                <Image
                  className="block h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  src={project.image}
                  alt={`${project.title} product interface showcase`}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 820px) 100vw, 33vw"
                  loading="lazy"
                />
                <span className="absolute top-4 right-4 grid size-[42px] place-items-center bg-ink/90 font-mono text-[9px] font-semibold text-white backdrop-blur">
                  0{index + 1}
                </span>
              </div>
              <div className="grid items-start gap-4 border-t border-line p-6">
                <div>
                  <span className="font-mono text-[9px] font-semibold tracking-[.11em] text-coral">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-[clamp(26px,2.8vw,42px)] leading-[1.08] font-semibold tracking-[-.05em]">
                    {project.title}
                  </h3>
                </div>
                <p className="min-h-[66px] max-w-[520px] text-xs leading-[1.65] text-muted">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-[7px]">
                  {project.tags.map((tag) => (
                    <span className={tagClass} key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-[45px] flex justify-center">
          <a
            className={`${buttonClass} border-ink text-ink hover:bg-ink hover:text-white`}
            href="/work"
          >
            View all projects <Arrow />
          </a>
        </div>
      </section>

      <section className="overflow-hidden bg-cream pt-6 pb-[90px]">
        <div className={`${sectionClass} pb-4`}>
          <SectionIntro
            eyebrow="Technology"
            title="A modern stack for products built to last."
            body="We choose proven, scalable technology around your product—not the other way around."
          />
        </div>
        <div
          className="overflow-hidden border-y border-line"
          aria-label="Technologies we use"
        >
          <div className="flex w-max animate-marquee motion-reduce:animate-none">
            {[...technologies, ...technologies].map((tech, index) => (
              <span
                className="flex items-center gap-6 px-6 py-[27px] text-[23px] font-semibold tracking-[-.03em]"
                key={`${tech}-${index}`}
              >
                <i className="font-normal not-italic text-coral">+</i>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={`${sectionClass} bg-paper`} id="process">
        <SectionIntro
          eyebrow="Our process"
          title="Momentum, without the mystery."
        />
        <div className="grid gap-x-5 gap-y-[55px] sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([number, title, description], index) => (
            <article className="lg:pr-8" key={number}>
              <div className="flex items-center font-mono text-[10px] font-semibold text-coral">
                <span>{number}</span>
                {index < process.length - 1 && (
                  <i
                    className={`relative ml-5 h-px flex-1 bg-line after:absolute after:top-[-2px] after:right-0 after:size-[5px] after:rounded-full after:bg-ink ${index === 1 ? "hidden lg:block" : ""}`}
                  />
                )}
              </div>
              <h3 className="mt-9 mb-3 text-[25px] font-semibold tracking-[-.035em]">
                {title}
              </h3>
              <p className="text-[13px] leading-[1.65] text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        className={`${sectionClass} grid justify-items-center bg-cream text-center`}
      >
        <div className="font-serif text-[100px] leading-[.7] text-coral">“</div>
        <blockquote className="mx-auto my-[35px] max-w-[1000px] text-[27px] leading-[1.25] tracking-[-.045em] md:text-[clamp(28px,3.3vw,48px)]">
          CoDrift didn&apos;t behave like an outside vendor. They challenged our
          assumptions, moved with urgency, and turned a complicated vision into
          a product our customers understood immediately.
        </blockquote>
        <div className="flex items-center gap-3 text-left">
          <span className="grid size-11 place-items-center rounded-full bg-ink font-mono text-[10px] font-semibold text-white">
            RK
          </span>
          <p className="text-[11px] leading-[1.55] text-muted">
            <strong className="text-xs text-ink">Rayan Khan</strong>
            <br />
            Founder, early-stage SaaS company
          </p>
        </div>
        <div className="mt-12 flex items-center gap-3.5">
          <button
            className="grid size-[37px] cursor-pointer place-items-center border border-line"
            aria-label="Previous testimonial"
          >
            ←
          </button>
          <span className="mx-2 font-mono text-[9px] font-semibold text-muted">
            01 / 03
          </span>
          <button
            className="grid size-[37px] cursor-pointer place-items-center border border-line"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>
      </section>

      <section
        className="grid gap-[70px] bg-night px-5 py-[90px] text-white md:px-[6vw] md:py-[120px] lg:grid-cols-[.9fr_1.1fr] lg:gap-[5vw] xl:gap-[9vw]"
        id="contact"
      >
        <div>
          <div className={`${eyebrowClass} text-[#a7abb4]`}>
            <span className="h-px w-[22px] bg-coral" />
            Start a conversation
          </div>
          <h2 className="my-[30px] text-5xl leading-none font-semibold tracking-[-.065em] md:mt-[50px] md:text-[clamp(48px,5.5vw,78px)]">
            Have an ambitious idea?
            <br />
            <em className="font-serif font-normal text-coral">
              Let&apos;s make it real.
            </em>
          </h2>
          <p className="max-w-[520px] text-[15px] leading-[1.75] text-[#9ca1ac]">
            Tell us what you&apos;re building, improving, or automating.
            We&apos;ll come back with useful questions and a clear next step.
          </p>
          <div className="mt-[55px] grid gap-[17px] text-xs text-[#8d929d]">
            <a
              className="text-sm font-semibold text-white"
              href="mailto:hello@codriftlabs.com"
            >
              hello@codriftlabs.com <Arrow />
            </a>
            <span>Based in Pakistan · Working worldwide</span>
          </div>
        </div>
        <ContactForm />
      </section>

      <footer className="bg-[#080b11] px-5 pt-[85px] pb-[30px] text-white md:px-[6vw]">
        <div className="grid gap-10 pb-[75px] sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr]">
          <a className={`${brandClass} self-start text-xl`} href="#top">
            <BrandMark />
            <span>CoDrift Labs</span>
          </a>
          <p className="text-sm leading-[1.7] text-[#8d929d]">
            Software engineering + AI systems
            <br />
            for ambitious companies.
          </p>
          <div className="grid grid-cols-2 gap-[50px] sm:col-start-2 sm:row-span-2 sm:row-start-1 lg:col-start-auto lg:row-auto">
            {[
              [
                "EXPLORE",
                [
                  ["#services", "Services"],
                  ["#ai", "AI Solutions"],
                  ["/work", "Work"],
                  ["#about", "About"],
                ],
              ],
              [
                "CONNECT",
                [
                  ["mailto:hello@codriftlabs.com", "Email"],
                  ["#contact", "LinkedIn"],
                  ["#contact", "Clutch"],
                ],
              ],
            ].map(([heading, links]) => (
              <div className="grid content-start gap-3" key={heading as string}>
                <span className="mb-2 font-mono text-[9px] font-semibold tracking-[.12em] text-[#626873]">
                  {heading as string}
                </span>
                {(links as string[][]).map(([href, label]) => (
                  <a
                    className="text-xs text-[#bdc0c7] transition-colors hover:text-coral"
                    href={href}
                    key={label}
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-[#272c35] pt-6 font-mono text-[9px] font-medium tracking-[.04em] text-[#686d78]">
          <span>© 2026 CoDrift Labs. All rights reserved.</span>
          <span>Privacy · Terms</span>
          <a className="text-[#a3a7af]" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
