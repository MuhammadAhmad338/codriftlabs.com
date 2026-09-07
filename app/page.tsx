import { ContactForm } from "./contact-form";

const services = [
  { number: "01", title: "Product engineering", description: "Scalable web platforms, mobile apps, and SaaS products engineered around your business model.", tags: ["Web development", "Mobile apps", "SaaS platforms"] },
  { number: "02", title: "Experience design", description: "Clear, conversion-focused interfaces and lean MVPs that move from idea to validated product quickly.", tags: ["UI/UX design", "MVP development", "Design systems"] },
  { number: "03", title: "Cloud & integrations", description: "Secure infrastructure, resilient APIs, and connected systems built to perform as you grow.", tags: ["AWS & cloud", "API integrations", "DevOps"] },
];

const aiSolutions = [
  ["A1", "AI chatbot development", "Conversational products that understand context and take action."],
  ["A2", "Agentic AI systems", "Goal-driven agents that plan, reason, and complete multi-step tasks."],
  ["A3", "Workflow automation", "AI-powered workflows that remove repetitive operational work."],
  ["A4", "LLM integrations", "Production-ready language model features inside your existing product."],
  ["A5", "OpenAI API integrations", "Secure, reliable implementation from prototype through scale."],
  ["A6", "RAG assistants", "Knowledge-base assistants grounded in your private business data."],
  ["A7", "Customer support agents", "Always-on service agents with smart escalation and reporting."],
  ["A8", "Sales qualification agents", "Automated lead research, qualification, routing, and follow-up."],
  ["A9", "Business automation", "Connected systems that turn complex internal processes into flows."],
  ["A10", "Custom AI for SaaS", "Defensible AI capabilities designed around your users and data."],
];

const projects = [
  { category: "AI OPERATIONS PLATFORM", title: "Atlas / Service intelligence", description: "A RAG-powered operations assistant that turns internal documentation and ticket history into instant, cited answers.", metric: "64%", metricLabel: "faster ticket resolution", tone: "coral", tags: ["Next.js", "OpenAI", "RAG", "AWS"] },
  { category: "B2B SAAS PRODUCT", title: "Nexa / Workflow OS", description: "A multi-tenant automation platform that gives lean teams a visual way to orchestrate complex business processes.", metric: "3.2×", metricLabel: "more workflows shipped", tone: "lime", tags: ["React", "Node.js", "PostgreSQL", "Stripe"] },
  { category: "MOBILE FINTECH", title: "Flux / Money in motion", description: "A polished cross-platform app with real-time transaction insights, smart budgets, and secure financial integrations.", metric: "4.8", metricLabel: "average app rating", tone: "blue", tags: ["React Native", "TypeScript", "AWS", "Plaid"] },
];

const technologies = ["Next.js", "TypeScript", "React", "React Native", "Node.js", "Python", "OpenAI", "LangChain", "AWS", "PostgreSQL", "Docker", "Vercel"];
const process = [
  ["01", "Discover", "We clarify the problem, users, constraints, and commercial goal."],
  ["02", "Design", "We map the experience and turn complexity into a focused product system."],
  ["03", "Build", "We ship in visible weekly increments with quality engineered in from day one."],
  ["04", "Evolve", "We launch, learn from real use, and keep improving what creates value."],
];

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /></span>;
}

function Arrow() { return <span aria-hidden="true">↗</span>; }

function SectionIntro({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return (
    <div className={`section-intro ${light ? "section-intro-light" : ""}`}>
      <div className="eyebrow"><span />{eyebrow}</div>
      <div><h2>{title}</h2>{body && <p>{body}</p>}</div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="CoDrift Labs home"><BrandMark /><span>CoDrift Labs</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a><a href="#ai">AI Solutions</a><a href="#work">Work</a><a href="#about">About</a>
        </nav>
        <a className="button button-small button-dark header-cta" href="#contact">Start a project <Arrow /></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            <a href="#services">Services</a><a href="#ai">AI Solutions</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Start a project <Arrow /></a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-copy reveal">
          <div className="availability"><span /> Now taking on Q4 projects</div>
          <h1>We build the software behind <em>what&apos;s next.</em></h1>
          <p>CoDrift Labs helps ambitious companies launch digital products, automate operations, and put AI to work where it matters.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Build with us <Arrow /></a>
            <a className="text-link" href="#work">View our work <span>↓</span></a>
          </div>
        </div>
        <div className="hero-visual reveal delay-1" aria-label="Connected AI systems illustration">
          <div className="visual-topline"><span>SYSTEM / ONLINE</span><span className="live-dot">LIVE</span></div>
          <div className="orbit orbit-one"><span /></div><div className="orbit orbit-two"><span /></div>
          <div className="orbit-center"><BrandMark /><small>INTELLIGENCE<br />CORE</small></div>
          <div className="signal-card signal-card-one"><span>01</span> PRODUCT</div>
          <div className="signal-card signal-card-two"><span>02</span> AUTOMATION</div>
          <div className="signal-card signal-card-three"><span>03</span> INTELLIGENCE</div>
          <div className="visual-footer"><span>DESIGN</span><i /><span>BUILD</span><i /><span>SCALE</span></div>
        </div>
        <div className="hero-trust"><span>Built for teams that refuse to stand still</span><div><b>STARTUPS</b><b>SAAS</b><b>ENTERPRISE</b><b>VENTURES</b></div></div>
      </section>

      <section className="about section" id="about">
        <SectionIntro eyebrow="About CoDrift" title="Small team. Senior thinking. Serious momentum." />
        <div className="about-grid">
          <p className="about-lead">We&apos;re a software engineering and AI studio for companies building their next advantage—not just their next feature.</p>
          <div className="about-copy"><p>From first prototype to production scale, our strategists, designers, and engineers work as one focused team. We translate complex ideas into products people understand and systems businesses can rely on.</p><a href="#process" className="text-link dark-link">How we work <Arrow /></a></div>
        </div>
        <div className="stats-strip" aria-label="Company statistics">
          <div><strong>30+</strong><span>Products launched</span></div><div><strong>12</strong><span>Industries served</span></div><div><strong>4.9/5</strong><span>Partner satisfaction</span></div><div><strong>100%</strong><span>Senior delivery team</span></div>
        </div>
      </section>

      <section className="services section" id="services">
        <SectionIntro eyebrow="What we build" title="From blank page to category-defining product." body="Strategy, design, engineering, and AI expertise—assembled around the outcome you need." />
        <div className="services-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.description}</p>
              <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a href="#contact" aria-label={`Discuss ${service.title}`}><Arrow /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="ai-section section" id="ai">
        <div className="ai-grid-bg" />
        <SectionIntro eyebrow="AI Solutions" title="Turn AI potential into business performance." body="We design intelligent systems that understand your context, connect your tools, and move work forward—with your team in control." light />
        <div className="ai-dashboard">
          <div className="ai-console">
            <div className="console-bar"><span /><span /><span /><b>CODRIFT / AGENT CONSOLE</b></div>
            <div className="console-body">
              <div className="console-line"><span>01</span><code>objective</code><p>Qualify inbound opportunity</p></div>
              <div className="console-line"><span>02</span><code>context</code><p>CRM + product analytics + email</p></div>
              <div className="console-line active"><span>03</span><code>action</code><p>Research → score → personalize</p></div>
              <div className="console-status"><i /> Agent reasoning in real time...</div>
            </div>
          </div>
          <div className="ai-promise"><span className="micro-label">BUILT FOR REAL WORK</span><p>AI that doesn&apos;t just answer.<br /><strong>AI that gets things done.</strong></p><a className="button button-primary" href="#contact">Build with AI <Arrow /></a></div>
        </div>
        <div className="ai-solutions-grid">
          {aiSolutions.map(([number, title, description]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><Arrow /></article>)}
        </div>
      </section>

      <section className="why section" id="why-us">
        <SectionIntro eyebrow="Why CoDrift" title="Your product deserves a team that sees the whole system." />
        <div className="why-grid">
          <article className="why-feature"><div className="why-index">01 / 04</div><div className="why-symbol">✦</div><h3>Business-first engineering</h3><p>Every technical decision starts with the value it should create—for users and for your business.</p></article>
          <article><div className="why-index">02 / 04</div><h3>Senior talent, directly involved</h3><p>The people in the room are the people doing the work. Less translation, better decisions, faster progress.</p></article>
          <article><div className="why-index">03 / 04</div><h3>Built to evolve</h3><p>Clean architecture and thoughtful foundations keep today&apos;s launch from becoming tomorrow&apos;s limitation.</p></article>
          <article><div className="why-index">04 / 04</div><h3>Clarity at every step</h3><p>Weekly demos, honest communication, and visible progress keep everyone aligned from day one.</p></article>
        </div>
      </section>

      <section className="work section" id="work">
        <SectionIntro eyebrow="Featured work" title="Digital products that create measurable movement." body="A look at the kinds of complex product and AI challenges we solve." />
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-card project-${project.tone}`} key={project.title}>
              <div className="project-copy"><span className="micro-label">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <div className="project-art" aria-hidden="true"><div className="project-window"><div className="window-top"><i /><i /><i /><span>0{index + 1}</span></div><div className="window-canvas"><div className="data-ring"><span>{project.metric}</span></div><div className="data-lines"><i /><i /><i /><i /></div></div></div></div>
              <div className="project-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
            </article>
          ))}
        </div>
        <div className="center-action"><a className="button button-outline" href="#contact">View our work <Arrow /></a></div>
      </section>

      <section className="tech-section">
        <div className="section tech-header"><SectionIntro eyebrow="Technology" title="A modern stack for products built to last." body="We choose proven, scalable technology around your product—not the other way around." /></div>
        <div className="tech-marquee" aria-label="Technologies we use"><div>{[...technologies, ...technologies].map((tech, index) => <span key={`${tech}-${index}`}><i>+</i>{tech}</span>)}</div></div>
      </section>

      <section className="process section" id="process">
        <SectionIntro eyebrow="Our process" title="Momentum, without the mystery." />
        <div className="process-grid">{process.map(([number, title, description], index) => <article key={number}><div className="process-top"><span>{number}</span>{index < process.length - 1 && <i />}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="testimonial-section section">
        <div className="quote-mark">“</div><blockquote>CoDrift didn&apos;t behave like an outside vendor. They challenged our assumptions, moved with urgency, and turned a complicated vision into a product our customers understood immediately.</blockquote>
        <div className="quote-author"><span>RK</span><p><strong>Rayan Khan</strong><br />Founder, early-stage SaaS company</p></div>
        <div className="quote-nav"><button aria-label="Previous testimonial">←</button><span>01 / 03</span><button aria-label="Next testimonial">→</button></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy"><div className="eyebrow light-eyebrow"><span />Start a conversation</div><h2>Have an ambitious idea?<br /><em>Let&apos;s make it real.</em></h2><p>Tell us what you&apos;re building, improving, or automating. We&apos;ll come back with useful questions and a clear next step.</p><div className="contact-meta"><a href="mailto:hello@codriftlabs.com">hello@codriftlabs.com <Arrow /></a><span>Based in Pakistan · Working worldwide</span></div></div>
        <ContactForm />
      </section>

      <footer>
        <div className="footer-main"><a className="brand footer-brand" href="#top"><BrandMark /><span>CoDrift Labs</span></a><p>Software engineering + AI systems<br />for ambitious companies.</p><div className="footer-links"><div><span>EXPLORE</span><a href="#services">Services</a><a href="#ai">AI Solutions</a><a href="#work">Work</a><a href="#about">About</a></div><div><span>CONNECT</span><a href="mailto:hello@codriftlabs.com">Email</a><a href="#contact">LinkedIn</a><a href="#contact">Clutch</a></div></div></div>
        <div className="footer-bottom"><span>© 2026 CoDrift Labs. All rights reserved.</span><span>Privacy · Terms</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
