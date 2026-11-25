import { projects } from "./projects";

export const services = [
  {
    id: "web",
    slug: "web-development",
    title: "Web Platforms & SaaS",
    short: "Enterprise portals, SaaS products and high-performance web apps.",
    description:
      "High-performance web applications, enterprise SaaS portals, and customer-facing platforms built with Next.js, React, TypeScript, and modern edge infrastructure.",
    image: "/projects/loomflow-inventory.png",
    items: ["SaaS product development", "Enterprise web portals", "E-commerce & marketplaces", "API & backend engineering"],
  },
  {
    id: "mobile",
    slug: "mobile-app-development",
    title: "Mobile Applications",
    short: "Native and cross-platform apps for iOS and Android.",
    description:
      "Native and cross-platform mobile apps for iOS and Android, engineered with smooth 60fps animations, offline-first data sync, and intuitive UX.",
    image: "/projects/resumely-app.png",
    items: ["iOS & Android apps", "React Native & Flutter", "Subscriptions & in-app purchases", "App modernization"],
  },
  {
    id: "cloud",
    slug: "devops",
    title: "Cloud & DevOps",
    short: "Resilient infrastructure, CI/CD and zero-downtime releases.",
    description:
      "Resilient cloud architectures, microservices, containerization, and automated CI/CD pipelines designed for zero downtime and effortless horizontal scaling.",
    image: "/projects/devkittools-web.webp",
    items: ["Cloud architecture on AWS & GCP", "Kubernetes & containers", "CI/CD automation", "Monitoring & reliability"],
  },
  {
    id: "ai",
    slug: "ai-solutions",
    title: "AI & Agentic Systems",
    short: "AI agents, LLM integrations, RAG and workflow automation.",
    description:
      "Custom AI agents, LLM integrations, retrieval-augmented generation (RAG), conversational assistants, and business workflow automation tailored to your data.",
    image: "/projects/resumely.webp",
    items: ["AI agents & assistants", "LLM & RAG integration", "Workflow automation", "Machine learning utilities"],
  },
] as const;

/** Industries derived from the products in projects.ts. */
export const industries = [
  {
    name: "Manufacturing & Operations",
    description: "Operations dashboards that track materials, production usage and stock levels so teams make inventory decisions in real time.",
    image: "/projects/loomflow-inventory.png",
    examples: ["LoomFlow"],
  },
  {
    name: "Cybersecurity & Privacy",
    description: "Consumer security and VPN products with clear connection flows, global server selection, protocol controls and subscription management.",
    image: "/projects/safenet.webp",
    examples: ["Kestrel VPN", "SafeNet VPN", "TytanVPN", "Sora VPN"],
  },
  {
    name: "HR & Careers",
    description: "AI-assisted career tools that help job seekers build ATS-friendly CVs, refine every section and export instantly.",
    image: "/projects/resumely.webp",
    examples: ["Resumely", "Resumely App"],
  },
  {
    name: "Food & Marketplaces",
    description: "Two-sided ordering experiences for discovering restaurants, tracking orders and managing storefronts.",
    image: "/projects/fooddash.webp",
    examples: ["FoodDash"],
  },
  {
    name: "Education & E-Learning",
    description: "Structured, distraction-free learning platforms that take learners from first lesson to production-ready skills.",
    image: "/projects/flutterlearn.webp",
    examples: ["FlutterLearn"],
  },
  {
    name: "Developer Tools & Productivity",
    description: "Privacy-first toolkits, calculators and task managers that make everyday work faster on web and mobile.",
    image: "/projects/devkittools-app.webp",
    examples: ["DevKitTools", "Daycount", "TaskFlow"],
  },
  {
    name: "Consumer & Entertainment",
    description: "Playful, characterful consumer apps with expressive UI, collectibles and engaging interactions.",
    image: "/projects/ghostdetector.webp",
    examples: ["Ghost Detector", "Prank App"],
  },
] as const;

export const caseStudies = [
  {
    title: "LoomFlow",
    category: "Manufacturing · Web Platform",
    summary: "A textile operations platform for tracking materials, production usage, stock levels, and supplier-ready inventory decisions.",
    delivered: ["Real-time inventory dashboard", "Production usage tracking", "Supplier-ready reporting"],
    image: "/projects/loomflow-inventory.png",
  },
  {
    title: "Resumely",
    category: "HR Tech · AI SaaS",
    summary: "A clean, ATS-friendly CV builder with professional templates, real-time editing, and instant PDF exports — on web and mobile.",
    delivered: ["AI writing assistance", "Real-time template editor", "Instant PDF export"],
    image: "/projects/resumely.webp",
  },
  {
    title: "Kestrel VPN",
    category: "Cybersecurity · Mobile App",
    summary: "A secure browsing companion with a clear connection flow, server switching, privacy controls, and built-in speed testing.",
    delivered: ["One-tap connection flow", "Global server switcher", "Built-in speed diagnostics"],
    image: "/projects/kestrel-vpn.png",
  },
  {
    title: "DevKitTools",
    category: "Developer Tools · Web & Mobile",
    summary: "A privacy-first developer toolkit with offline utilities, secure generators, and a built-in AI coding assistant.",
    delivered: ["Offline-first utilities", "Locally processed data", "AI coding assistant"],
    image: "/projects/devkittools-web.webp",
  },
  {
    title: "FoodDash",
    category: "Marketplace · Mobile App",
    summary: "A bright two-sided ordering experience for discovering restaurants, tracking orders, and managing storefronts.",
    delivered: ["Customer ordering app", "Live order tracking", "Merchant storefront tools"],
    image: "/projects/fooddash.webp",
  },
] as const;

export const stats = [
  { value: projects.length, suffix: "+", label: "Products designed & shipped" },
  { value: industries.length, suffix: "", label: "Industries served" },
  { value: services.length, suffix: "", label: "Core capability areas" },
  { value: 1, suffix: " day", label: "Typical response time", prefix: "<" },
] as const;

export const differentiators = [
  { title: "Product mindset", body: "We think like owners — scope, UX and engineering decisions are made around outcomes, not tickets.", icon: "spark" },
  { title: "Full-stack under one roof", body: "Web, mobile, cloud and AI delivered by one team, so nothing gets lost between vendors.", icon: "layers" },
  { title: "AI-native delivery", body: "LLMs, RAG and agents built with deterministic safeguards and structured outputs for real business use.", icon: "cpu" },
  { title: "Quality by default", body: "Typed code, automated tests and CI/CD on every project — production standards from day one.", icon: "shield" },
  { title: "Transparent process", body: "Working builds every sprint and a clear roadmap, so you always know where the product stands.", icon: "eye" },
  { title: "Built to scale", body: "Cloud architectures designed for growth, with monitoring and support after launch.", icon: "chart" },
] as const;

export const insights = [
  {
    date: "September 2026",
    category: "Cloud Architecture",
    title: "Architecting Multi-Tenant Cloud SaaS on AWS & Kubernetes",
    description: "Strategies for isolated tenant schemas, zero-leakage security boundaries, and horizontal pod auto-scaling across global clusters.",
    readTime: "6 min read",
    image: "/projects/devkittools-web.webp",
  },
  {
    date: "August 2026",
    category: "Artificial Intelligence",
    title: "Production AI: Deterministic Safeguards & Agent Swarms",
    description: "How we build verifiable tool-calling agents, structured JSON schemas, and real-time RAG pipelines for mission-critical domains.",
    readTime: "8 min read",
    image: "/projects/resumely.webp",
  },
  {
    date: "July 2026",
    category: "Mobile Performance",
    title: "Mobile Engineering: 60 FPS in React Native & Flutter",
    description: "Profiling render bottlenecks, thread concurrency, and native bridging to deliver frictionless mobile experiences.",
    readTime: "5 min read",
    image: "/projects/taskflow.webp",
  },
] as const;

export const techGroups = [
  { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { name: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
  { name: "Backend & Data", items: ["Node.js", "Python", "PostgreSQL", "Firebase"] },
  { name: "Cloud & DevOps", items: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Terraform"] },
  { name: "AI", items: ["OpenAI", "LangChain", "RAG pipelines", "Vector databases"] },
] as const;

export const engagementSteps = [
  { title: "Share your idea", body: "Tell us what you want to build and the problem it solves." },
  { title: "Get a roadmap", body: "We reply within one business day with clear next steps and an architectural plan." },
  { title: "Start building", body: "A dedicated team ships working builds every sprint until launch — and beyond." },
] as const;
