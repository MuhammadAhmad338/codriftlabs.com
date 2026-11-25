export type IllustrationKind = "web" | "mobile" | "devops" | "kubernetes" | "ai" | "design";

export type ServicePage = {
  slug: string;
  name: string;
  short: string;
  eyebrow: string;
  headline: string;
  intro: string;
  illustration: IllustrationKind;
  outcomes: { title: string; body: string }[];
  included: string[];
  stack: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "web-development",
    name: "Web Development",
    short: "Fast, scalable web apps, SaaS products and enterprise portals.",
    eyebrow: "Web Platforms & SaaS",
    headline: "Web platforms that load fast, rank well and scale with you",
    intro:
      "From customer-facing websites to complex SaaS products and internal portals, we build web applications with Next.js, React and TypeScript on modern edge infrastructure.",
    illustration: "web",
    outcomes: [
      { title: "Launch a SaaS product", body: "Go from idea to a subscription-ready product with auth, billing, dashboards and multi-tenant data." },
      { title: "Replace spreadsheets with software", body: "Turn manual processes into custom internal tools and dashboards your team actually enjoys using." },
      { title: "Faster pages, better SEO", body: "Server rendering, edge caching and optimized assets so pages load quickly and search engines can index them." },
      { title: "Modernize a legacy system", body: "Incrementally migrate old web apps to a modern, typed stack without stopping the business." },
      { title: "Connect your tools", body: "Integrate payments, CRMs, ERPs and third-party APIs into one reliable platform." },
      { title: "Scale without rewrites", body: "Architecture planned for growth, from first user to high traffic, with clean, maintainable code." },
    ],
    included: [
      "SaaS product development",
      "Enterprise web portals & dashboards",
      "Marketing sites & landing pages",
      "E-commerce & marketplaces",
      "REST & GraphQL API development",
      "Legacy app modernization",
      "Performance & SEO optimization",
      "Ongoing maintenance & support",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "Prisma", "Stripe", "Vercel / AWS"],
    idealFor: ["Startups launching an MVP", "Businesses replacing manual workflows", "Teams modernizing legacy web apps", "Companies building customer portals"],
    faqs: [
      { q: "How long does it take to build a web app?", a: "A focused MVP typically takes a few weeks to a few months depending on scope. After a short discovery call we give you a clear timeline and milestone plan." },
      { q: "Will I own the source code?", a: "Yes. You own all code, designs and infrastructure we create for your project." },
      { q: "Can you work with our existing codebase?", a: "Absolutely. We regularly extend, refactor and modernize existing applications." },
      { q: "Do you provide support after launch?", a: "Yes — we offer ongoing maintenance, monitoring and feature development after go-live." },
    ],
    related: ["ui-ux-design", "devops", "ai-solutions"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    short: "Native and cross-platform iOS & Android apps.",
    eyebrow: "iOS & Android",
    headline: "Mobile apps people keep on their home screen",
    intro:
      "We design and build smooth, reliable iOS and Android apps with React Native, Flutter, Swift and Kotlin — from first prototype to App Store and Google Play launch.",
    illustration: "mobile",
    outcomes: [
      { title: "One codebase, two platforms", body: "Reach iOS and Android users at the same time with cross-platform apps that still feel native." },
      { title: "Works offline", body: "Offline-first data sync so your app stays useful on weak or no connections." },
      { title: "Monetize your app", body: "Subscriptions, in-app purchases and paywalls set up correctly on both stores." },
      { title: "Smooth, 60fps experiences", body: "Fluid animations and gestures that make the app feel fast and polished." },
      { title: "Engage users", body: "Push notifications, deep links and analytics to bring users back and understand behaviour." },
      { title: "Ship to the stores", body: "We handle builds, store listings, review guidelines and release management." },
    ],
    included: [
      "iOS & Android app development",
      "React Native & Flutter apps",
      "Native Swift & Kotlin modules",
      "Subscriptions & in-app purchases",
      "Push notifications & deep links",
      "Offline sync & local storage",
      "App Store & Play Store launch",
      "App modernization & maintenance",
    ],
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "Firebase", "RevenueCat", "Fastlane"],
    idealFor: ["Consumer app startups", "Businesses extending a web product to mobile", "Teams rebuilding an outdated app", "Subscription and utility apps"],
    faqs: [
      { q: "Native or cross-platform — which should I choose?", a: "Cross-platform (React Native or Flutter) suits most products and saves time and cost. We recommend native when you need deep platform features or maximum performance." },
      { q: "Do you publish the app to the stores?", a: "Yes. We prepare builds, store listings and handle the review and release process." },
      { q: "Can you add in-app subscriptions?", a: "Yes, we implement subscriptions and in-app purchases on both iOS and Android." },
      { q: "Can you take over an existing app?", a: "Yes. We audit the current codebase and then improve, extend or rebuild it." },
    ],
    related: ["ui-ux-design", "web-development", "ai-solutions"],
  },
  {
    slug: "devops",
    name: "DevOps & CI/CD",
    short: "Automated pipelines, cloud infrastructure and reliable releases.",
    eyebrow: "Cloud & DevOps",
    headline: "Ship faster with automated, zero-downtime releases",
    intro:
      "We automate how your software is built, tested and deployed, and run it on resilient cloud infrastructure on AWS and Google Cloud — so your team ships with confidence.",
    illustration: "devops",
    outcomes: [
      { title: "Deploy on every merge", body: "CI/CD pipelines that build, test and deploy automatically, turning releases into a non-event." },
      { title: "Zero-downtime releases", body: "Blue-green and rolling deployments so users never see a maintenance page." },
      { title: "Infrastructure as code", body: "Reproducible environments defined in Terraform — no more snowflake servers." },
      { title: "Lower cloud costs", body: "Right-sized resources, autoscaling and cost visibility so you only pay for what you use." },
      { title: "See problems first", body: "Monitoring, logging and alerting that catch issues before your customers do." },
      { title: "Security built in", body: "Secrets management, least-privilege access and automated dependency scanning." },
    ],
    included: [
      "CI/CD pipeline setup",
      "AWS & Google Cloud architecture",
      "Infrastructure as code (Terraform)",
      "Docker containerization",
      "Monitoring, logging & alerting",
      "Cloud migration",
      "Cost optimization",
      "Security & compliance hardening",
    ],
    stack: ["AWS", "Google Cloud", "Terraform", "Docker", "GitHub Actions", "GitLab CI", "Prometheus", "Grafana"],
    idealFor: ["Teams with slow, manual deployments", "Startups preparing to scale", "Companies migrating to the cloud", "Businesses with rising cloud bills"],
    faqs: [
      { q: "We deploy manually today. Where do we start?", a: "We start with an audit of your current setup, then introduce containerization and a CI/CD pipeline step by step without disrupting releases." },
      { q: "Which cloud do you work with?", a: "Mainly AWS and Google Cloud. We help you choose based on your stack, team and budget." },
      { q: "Can you reduce our cloud bill?", a: "Yes — we review usage, right-size resources and set up autoscaling and cost monitoring." },
      { q: "Do you offer ongoing DevOps support?", a: "Yes, we can manage and monitor your infrastructure on an ongoing basis." },
    ],
    related: ["kubernetes", "web-development", "ai-solutions"],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    short: "Container orchestration, microservices and auto-scaling clusters.",
    eyebrow: "Container Orchestration",
    headline: "Kubernetes clusters that scale themselves and heal on their own",
    intro:
      "We design, migrate and operate production Kubernetes on AWS EKS and Google GKE — microservices, autoscaling and GitOps workflows done right.",
    illustration: "kubernetes",
    outcomes: [
      { title: "Scale automatically", body: "Horizontal pod and cluster autoscaling that handles traffic spikes without manual work." },
      { title: "Self-healing workloads", body: "Failed containers restart and reschedule automatically, keeping services available." },
      { title: "Break up the monolith", body: "Move to microservices gradually, with clear service boundaries and safe rollouts." },
      { title: "GitOps deployments", body: "Every change versioned in Git and rolled out declaratively with Argo CD or Flux." },
      { title: "Multi-tenant isolation", body: "Namespaces, network policies and resource quotas to keep tenants and teams separated." },
      { title: "Full observability", body: "Metrics, logs and traces across every service so you can debug in minutes." },
    ],
    included: [
      "Kubernetes architecture & setup",
      "EKS & GKE cluster management",
      "Migration from VMs to containers",
      "Helm charts & manifests",
      "GitOps with Argo CD / Flux",
      "Autoscaling & resource tuning",
      "Service mesh & networking",
      "Cluster security & upgrades",
    ],
    stack: ["Kubernetes", "AWS EKS", "Google GKE", "Helm", "Argo CD", "Istio", "Prometheus", "Terraform"],
    idealFor: ["Products outgrowing a single server", "Teams adopting microservices", "SaaS platforms needing tenant isolation", "Companies with unpredictable traffic"],
    faqs: [
      { q: "Do we actually need Kubernetes?", a: "Not always. For smaller apps, simpler managed platforms can be better. We'll give you an honest recommendation after reviewing your needs." },
      { q: "Can you migrate our existing app to Kubernetes?", a: "Yes — we containerize your services and migrate them incrementally with minimal risk." },
      { q: "Managed or self-hosted Kubernetes?", a: "We usually recommend managed services like EKS or GKE to reduce operational overhead." },
      { q: "Who maintains the cluster after setup?", a: "We can hand it over with documentation and training, or manage it for you." },
    ],
    related: ["devops", "web-development", "ai-solutions"],
  },
  {
    slug: "ai-solutions",
    name: "AI Solutions",
    short: "AI agents, LLM integrations, RAG and workflow automation.",
    eyebrow: "AI & Agentic Systems",
    headline: "Put AI to work on your real business problems",
    intro:
      "We build custom AI agents, LLM-powered features, retrieval-augmented generation (RAG) and automations grounded in your own data — with safeguards fit for production.",
    illustration: "ai",
    outcomes: [
      { title: "Automate repetitive work", body: "AI workflows that read, classify, summarize and act on documents, emails and tickets." },
      { title: "Chat with your data", body: "RAG assistants that answer questions accurately from your docs, knowledge base or database." },
      { title: "Add AI to your product", body: "Smart features like writing assistance, recommendations and semantic search inside your app." },
      { title: "Agents that take action", body: "Tool-calling agents that update systems, trigger workflows and report back." },
      { title: "Reliable, structured output", body: "Validated JSON schemas and guardrails so AI output is predictable and safe to use." },
      { title: "Keep data private", body: "Architectures that respect data privacy, access control and compliance needs." },
    ],
    included: [
      "Custom AI agents & assistants",
      "LLM integration (OpenAI & others)",
      "RAG pipelines & vector search",
      "Document processing & extraction",
      "Workflow automation",
      "AI features for existing products",
      "Evaluation & guardrails",
      "Machine learning utilities",
    ],
    stack: ["OpenAI API", "LangChain", "Python", "Pinecone", "pgvector", "FastAPI", "Next.js", "AWS"],
    idealFor: ["Teams buried in manual, repetitive tasks", "Products adding AI features", "Companies with large knowledge bases", "Support and operations teams"],
    faqs: [
      { q: "Is our data used to train AI models?", a: "We design solutions using providers and settings that keep your data private, and can use self-hosted options where required." },
      { q: "How do you stop the AI from making things up?", a: "We ground answers in your data with RAG, validate outputs against schemas and add evaluation and guardrails." },
      { q: "Can AI connect to our existing tools?", a: "Yes — agents can call your APIs, databases and SaaS tools to take real actions." },
      { q: "How do we start?", a: "Usually with a small, high-value use case we can prototype quickly, then expand from there." },
    ],
    related: ["web-development", "devops", "mobile-app-development"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    short: "Product strategy, user flows, interface design and prototypes.",
    eyebrow: "Product Design",
    headline: "Interfaces that feel obvious, look great and convert",
    intro:
      "We turn ideas into clear user flows, polished interfaces and clickable prototypes — so you can validate with real users before writing a line of code.",
    illustration: "design",
    outcomes: [
      { title: "Validate before you build", body: "Clickable prototypes you can test with users and show to investors." },
      { title: "Clear user journeys", body: "Flows mapped around what users need to do, removing friction at every step." },
      { title: "A consistent design system", body: "Reusable components and styles that keep your product consistent as it grows." },
      { title: "Higher conversion", body: "Onboarding, paywalls and checkout designed to turn visitors into customers." },
      { title: "Accessible by default", body: "Contrast, sizing and interactions that work for everyone." },
      { title: "Smooth developer handoff", body: "Specs and assets developers can build from without guesswork." },
    ],
    included: [
      "Product discovery & strategy",
      "User flows & wireframes",
      "UI design for web & mobile",
      "Clickable prototypes",
      "Design systems",
      "UX audits & redesigns",
      "Onboarding & paywall design",
      "Developer handoff",
    ],
    stack: ["Figma", "FigJam", "Prototyping", "Design systems", "Usability testing"],
    idealFor: ["Founders validating a new idea", "Products with low conversion or retention", "Teams needing a design system", "Apps due for a redesign"],
    faqs: [
      { q: "Can you design without building?", a: "Yes, design-only engagements are available, and we can hand off to your developers." },
      { q: "What do we receive at the end?", a: "Figma files, a component library, prototypes and developer-ready specs." },
      { q: "Do you redesign existing products?", a: "Yes — we start with a UX audit and prioritize the changes with the biggest impact." },
      { q: "How involved will we be?", a: "Very. We review designs with you regularly so the product reflects your vision." },
    ],
    related: ["web-development", "mobile-app-development", "ai-solutions"],
  },
];

export const getService = (slug: string) => servicePages.find((s) => s.slug === slug);

export const deliverySteps = [
  { title: "Discover", body: "We understand your goals, users and constraints, then define scope and a roadmap." },
  { title: "Design", body: "Flows, architecture and interfaces you can review and click through." },
  { title: "Build", body: "Short sprints with a working build in your hands every iteration." },
  { title: "Launch & support", body: "Automated deployment, monitoring and ongoing improvements after go-live." },
];
