"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { SiteHeader } from "./site-header";
import { MultimodalShowcase } from "./multimodal-showcase";
import { ContactForm } from "./contact-form";

const heroScreens = [
  {
    id: "web",
    label: "Web & SaaS",
    title: "LoomFlow Enterprise Dashboard",
    tag: "Next.js • PostgreSQL • Edge APIs",
    image: "/projects/loomflow-inventory.png",
    stat: "99.99% Uptime",
    speed: "42ms TTFB",
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    title: "Kestrel Security & VPN",
    tag: "React Native • iOS & Android",
    image: "/projects/kestrel-vpn.png",
    stat: "60 FPS Native",
    speed: "Zero Crash SLA",
  },
  {
    id: "ai",
    label: "AI Solutions",
    title: "Resumely AI Career SaaS",
    tag: "OpenAI • RAG • Vector DB",
    image: "/projects/resumely.webp",
    stat: "Autonomous Agent",
    speed: "Instant Synthesis",
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    title: "DevKitTools Cloud Platform",
    tag: "AWS • Docker • Microservices",
    image: "/projects/devkittools-web.webp",
    stat: "Auto-Scaling",
    speed: "Global Edge",
  },
];

const services = [
  {
    num: "01",
    title: "Web Platforms & SaaS",
    description: "High-performance web applications, enterprise SaaS portals, and customer-facing platforms built with Next.js, React, TypeScript, and modern edge infrastructure.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: "/projects/loomflow-inventory.png",
  },
  {
    num: "02",
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps for iOS and Android. Engineered with smooth 60fps animations, offline-first data synchronization, and intuitive UX.",
    technologies: ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)", "Firebase"],
    image: "/projects/kestrel-vpn.png",
  },
  {
    num: "03",
    title: "Cloud & DevOps Solutions",
    description: "Resilient cloud architectures, microservices, containerization, and automated CI/CD pipelines designed for zero downtime and effortless horizontal scaling.",
    technologies: ["AWS", "Google Cloud", "Kubernetes", "Docker", "Terraform", "CI/CD"],
    image: "/projects/devkittools-web.webp",
  },
  {
    num: "04",
    title: "AI & Agentic Systems",
    description: "Custom AI agents, LLM integrations, retrieval-augmented generation (RAG), conversational assistants, and business workflow automation tailored to your data.",
    technologies: ["OpenAI API", "LangChain", "RAG Pipelines", "Vector Databases", "Python"],
    image: "/projects/resumely.webp",
  },
];

const engineeringInsights = [
  {
    date: "September 2026",
    category: "Cloud Architecture",
    title: "Architecting Multi-Tenant Cloud SaaS on AWS & Kubernetes",
    description: "Strategies for isolated tenant schemas, zero-leakage security boundaries, and horizontal pod auto-scaling across global clusters.",
    readTime: "6 min read",
    badge: "AWS & DevOps",
  },
  {
    date: "August 2026",
    category: "Artificial Intelligence",
    title: "Production AI: Deterministic Safeguards & Agent Swarms",
    description: "How we build verifiable tool-calling agents, structured JSON schemas, and real-time RAG pipelines for mission-critical enterprise domains.",
    readTime: "8 min read",
    badge: "LLM & RAG",
  },
  {
    date: "July 2026",
    category: "Mobile Performance",
    title: "Mobile Engineering: 60 FPS in React Native & Flutter",
    description: "Profiling render bottlenecks, thread concurrency, and native bridging to deliver frictionless mobile user experiences.",
    readTime: "5 min read",
    badge: "Mobile Apps",
  },
];

export default function Home() {
  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const currentScreen = heroScreens[activeHeroTab];

  return (
    <div className="min-h-screen bg-[#f9f9fb] text-[#111111] font-sans antialiased overflow-x-hidden selection:bg-[#111111] selection:text-white">
      {/* Fixed Site Header */}
      <SiteHeader current="home" />

      {/* Subtle Atmospheric Blue Glow around edges (World Labs signature) */}
      <div className="pointer-events-none fixed inset-0 z-0 ambient-edge-glow opacity-50" />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative z-10 pt-36 sm:pt-40 lg:pt-44 pb-12 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="max-w-4xl">
          {/* Subtle Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium text-gray-700 backdrop-blur-xs shadow-xs">
            <span className="size-2 shrink-0 rounded-full bg-blue-600 animate-pulse" />
            <span className="hidden sm:inline">Software Development • Web • Mobile • Cloud • AI</span>
            <span className="sm:hidden">Web • Mobile • Cloud • AI</span>
          </div>

          {/* Grand World Labs Editorial Typography */}
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[88px] tracking-[-0.05em] leading-[1.0] text-[#111111]">
            <span>Codrift Labs</span>
            <br />
            <span className="text-[#8792a2] italic font-normal">
              Software, Cloud & AI
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-[#6b7280] font-normal max-w-2xl leading-relaxed">
            We are a software engineering company building modern web platforms, high-performance mobile apps, and resilient cloud architectures — powered by intelligent AI solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#111111] px-7 py-3.5 text-xs font-medium text-white transition-all hover:bg-black/85 active:scale-98 shadow-sm"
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
            </a>

            <a
              href="#featured-work"
              className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white/80 px-7 py-3.5 text-xs font-medium text-gray-800 transition-all hover:border-black/40 hover:bg-white active:scale-98 shadow-xs"
            >
              View our work
            </a>
          </div>
        </div>

        {/* Clean, Modern Product Mockup Frame (Real UI Screenshots instead of heavy illustrations) */}
        <div className="relative mt-12 w-full rounded-2xl border border-black/[0.08] bg-white p-3 lg:p-4 card-shadow-light">
          {/* Top Window Bar with Switchable Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-3 px-2">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-red-400/80" />
              <span className="size-3 rounded-full bg-amber-400/80" />
              <span className="size-3 rounded-full bg-green-400/80" />
              <span className="ml-3 hidden sm:inline-block font-mono text-[11px] text-gray-500 uppercase tracking-wider">
                codrift://platforms/{currentScreen.id}
              </span>
            </div>

            {/* Interactive Tab Switcher */}
            <div className="flex items-center gap-1.5 rounded-full bg-gray-100 p-1 overflow-x-auto max-w-full no-scrollbar">
              {heroScreens.map((screen, idx) => (
                <button
                  key={screen.id}
                  onClick={() => setActiveHeroTab(idx)}
                  className={`shrink-0 rounded-full px-3 sm:px-3.5 py-1 text-[11px] sm:text-xs font-medium transition-all ${
                    activeHeroTab === idx
                      ? "bg-white text-black shadow-xs"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  {screen.label}
                </button>
              ))}
            </div>
          </div>

          {/* Screenshot Display Frame */}
          <div className="relative mt-3 h-[320px] sm:h-[420px] lg:h-[520px] w-full rounded-xl overflow-hidden bg-[#0c0e14] group">
            <Image
              src={currentScreen.image}
              alt={currentScreen.title}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />

            {/* Subtle Gradient Shade at Bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Overlay Info Badges */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
              <div>
                <span className="inline-block rounded-full bg-white/20 backdrop-blur-md px-3 py-0.5 text-[11px] font-mono text-gray-200">
                  {currentScreen.tag}
                </span>
                <h3 className="mt-2 text-lg sm:text-2xl font-semibold tracking-tight">
                  {currentScreen.title}
                </h3>
              </div>

              {/* Performance Badges */}
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs font-mono text-emerald-400">
                  ● {currentScreen.stat}
                </span>
                <span className="rounded-lg bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs font-mono text-blue-300">
                  ⚡ {currentScreen.speed}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MANIFESTO / STATEMENT SECTION (World Labs Section 2) */}
      {/* ========================================================================= */}
      <section id="about" className="relative z-10 px-6 lg:px-10 py-20 sm:py-24 lg:py-28 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Real Software Product Preview Card instead of heavy illustration */}
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full rounded-2xl overflow-hidden border border-black/[0.08] bg-white p-6 card-shadow-light flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
                Production Standard
              </span>
              <h3 className="mt-2 font-heading text-2xl lg:text-3xl text-gray-900 tracking-tight">
                Crafted for Speed & Scale
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                From responsive SaaS platforms to cross-platform mobile apps, every system is engineered with typed correctness, resilient databases, and automated deployments.
              </p>
            </div>

            {/* Embedded Real Project Preview */}
            <div className="relative my-4 h-48 w-full rounded-xl overflow-hidden border border-black/[0.08] bg-gray-100">
              <Image
                src="/projects/loomflow-inventory.png"
                alt="CoDrift Labs Web Platform Delivery"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-medium">
                Live Deployment • LoomFlow
              </div>
            </div>

            <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs text-gray-500 font-mono">
              <span>TypeScript • React • AWS</span>
              <span className="text-emerald-600 font-semibold">● 100% Tested</span>
            </div>
          </div>

          {/* Right Column: Editorial Serif Manifesto Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-8 lg:p-14 xl:p-18 card-shadow-light border border-black/[0.06] flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
                Our Engineering Standard
              </span>

              <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[48px] leading-[1.15] tracking-[-0.04em] text-[#111111]">
                Engineering excellence transforms ideas into products, code into resilient infrastructure, and AI into competitive advantage.
              </h2>

              <p className="mt-6 text-base lg:text-lg text-[#6b7280] font-normal leading-relaxed">
                CoDrift Labs partners with fast-growing startups and enterprises to architect, design, and deploy full-lifecycle digital software. Whether building a breakthrough SaaS web platform, an offline-first mobile app, or automated AI agent pipelines, we deliver with uncompromising quality.
              </p>

              {/* 4 Feature Badges */}
              <div className="mt-8 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-black/6 bg-gray-50/70 p-4">
                  <h4 className="text-sm font-semibold text-gray-900">Web Platforms</h4>
                  <p className="text-xs text-gray-500 mt-1">Next.js, React, SaaS, high-speed APIs</p>
                </div>
                <div className="rounded-xl border border-black/6 bg-gray-50/70 p-4">
                  <h4 className="text-sm font-semibold text-gray-900">Mobile Apps</h4>
                  <p className="text-xs text-gray-500 mt-1">iOS & Android, React Native, Flutter</p>
                </div>
                <div className="rounded-xl border border-black/6 bg-gray-50/70 p-4">
                  <h4 className="text-sm font-semibold text-gray-900">Cloud & DevOps</h4>
                  <p className="text-xs text-gray-500 mt-1">AWS, Docker, K8s, auto-scaling</p>
                </div>
                <div className="rounded-xl border border-black/6 bg-gray-50/70 p-4">
                  <h4 className="text-sm font-semibold text-gray-900">AI Solutions</h4>
                  <p className="text-xs text-gray-500 mt-1">AI Agents, LLMs, RAG & Automation</p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3.5 text-xs font-medium text-white transition-all hover:bg-black/85 active:scale-98"
              >
                Learn more about our services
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
              </a>

              <span className="text-xs font-mono text-gray-400">
                CODRIFT // VERIFIED DELIVERY
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MULTIMODAL SHOWCASE (From idea to production software) */}
      {/* ========================================================================= */}
      <div id="services">
        <MultimodalShowcase />
      </div>

      {/* ========================================================================= */}
      {/* 4. DARK SECTION: FEATURED WORK & PRODUCTS (World Labs Section 4) */}
      {/* ========================================================================= */}
      <section id="featured-work" className="relative z-10 bg-[#111317] text-white py-24 sm:py-28 lg:py-32">
        <div className="px-6 lg:px-10 max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Selected Deployments
            </span>
            <h2 className="mt-2 font-heading text-4xl lg:text-[62px] tracking-[-0.04em] leading-[1.1] text-white">
              Featured Work
            </h2>
            <p className="mt-5 text-base lg:text-lg text-gray-300 font-normal leading-relaxed">
              Explore in-depth platforms and systems engineered by CoDrift Labs — showcasing real-world web applications, mobile products, and AI workflows running in production.
            </p>
          </div>

          {/* 3 Large Showcase Cards with REAL IMAGES */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Web Platforms & SaaS */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1a1d24] min-h-[500px] p-6 lg:p-7 transition-all duration-300 hover:border-white/30 hover:scale-[1.01]">
              <div className="relative z-10">
                <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest">
                  Web Platform & SaaS
                </span>
                <h3 className="font-heading text-2xl lg:text-3xl text-white tracking-tight mt-1">
                  LoomFlow Operations
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    NEXT.JS 16
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    POSTGRESQL
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    SAAS
                  </span>
                </div>
              </div>

              {/* Real Project Image */}
              <div className="my-5 relative h-52 w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <Image
                  src="/projects/loomflow-inventory.png"
                  alt="LoomFlow Inventory Platform"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
                <p className="text-xs text-gray-300 line-clamp-2">
                  A textile operations platform for tracking materials, production usage, stock levels, and real-time inventory decisions.
                </p>
                <a
                  href="/work"
                  className="shrink-0 text-xs font-medium text-white underline hover:text-blue-300 ml-4"
                >
                  Explore →
                </a>
              </div>
            </div>

            {/* Card 2: Mobile Security & Consumer Apps */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1a1d24] min-h-[500px] p-6 lg:p-7 transition-all duration-300 hover:border-white/30 hover:scale-[1.01]">
              <div className="relative z-10">
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                  Mobile Application
                </span>
                <h3 className="font-heading text-2xl lg:text-3xl text-white tracking-tight mt-1">
                  Kestrel Security App
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    IOS & ANDROID
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    REACT NATIVE
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    SECURITY
                  </span>
                </div>
              </div>

              {/* Real Project Image */}
              <div className="my-5 relative h-52 w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <Image
                  src="/projects/kestrel-vpn.png"
                  alt="Kestrel VPN Mobile App"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
                <p className="text-xs text-gray-300 line-clamp-2">
                  A high-speed secure mobile companion with an intuitive server switcher, privacy controls, and diagnostics.
                </p>
                <a
                  href="/work"
                  className="shrink-0 text-xs font-medium text-white underline hover:text-blue-300 ml-4"
                >
                  Explore →
                </a>
              </div>
            </div>

            {/* Card 3: AI Assistant & Automation Platform */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1a1d24] min-h-[500px] p-6 lg:p-7 transition-all duration-300 hover:border-white/30 hover:scale-[1.01]">
              <div className="relative z-10">
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                  AI Solution & SaaS
                </span>
                <h3 className="font-heading text-2xl lg:text-3xl text-white tracking-tight mt-1">
                  Resumely AI Career SaaS
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    AI AGENT
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    OPENAI API
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase text-gray-200">
                    CLOUD SYNC
                  </span>
                </div>
              </div>

              {/* Real Project Image */}
              <div className="my-5 relative h-52 w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <Image
                  src="/projects/resumely.webp"
                  alt="Resumely AI Career SaaS"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
                <p className="text-xs text-gray-300 line-clamp-2">
                  An ATS-friendly AI platform featuring real-time semantic analysis, automated prompt optimization, and instant exports.
                </p>
                <a
                  href="/work"
                  className="shrink-0 text-xs font-medium text-white underline hover:text-blue-300 ml-4"
                >
                  Explore →
                </a>
              </div>
            </div>
          </div>

          {/* Centered Button to View All Projects */}
          <div className="mt-14 text-center">
            <a
              href="/work"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-xs font-medium text-black transition-all hover:bg-gray-100 active:scale-98 shadow-md"
            >
              View all 19+ projects →
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SERVICES BREAKDOWN: WHAT WE BUILD */}
      {/* ========================================================================= */}
      <section className="relative z-10 px-6 lg:px-10 py-24 sm:py-28 lg:py-32 max-w-7xl mx-auto border-t border-black/[0.06]">
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
            End-To-End Development
          </span>
          <h2 className="mt-2 font-heading text-4xl lg:text-[54px] tracking-[-0.04em] text-[#111111]">
            What we build
          </h2>
          <p className="mt-3 text-base text-[#717784]">
            From early-stage MVPs to enterprise infrastructure, we build software products engineered to perform and scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.num}
              className="rounded-2xl border border-black/[0.08] bg-white p-8 card-shadow-light flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-sm text-gray-400">{service.num}</span>
                <h3 className="font-heading text-2xl lg:text-3xl text-[#111111] mt-2">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm lg:text-base text-[#717784] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-black/[0.06]">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-2">
                  Technologies
                </span>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-black/[0.04] px-3 py-1 text-xs font-medium text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. ENGINEERING & INSIGHTS (Clean Cards without heavy illustrations) */}
      {/* ========================================================================= */}
      <section id="research" className="relative z-10 px-6 lg:px-10 py-24 sm:py-28 lg:py-32 max-w-7xl mx-auto border-t border-black/[0.06]">
        <div className="mb-14 text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
            Technical Publications
          </span>
          <h2 className="mt-2 font-heading text-4xl lg:text-[56px] tracking-[-0.04em] text-[#111111]">
            Engineering & Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {engineeringInsights.map((article) => (
            <div
              key={article.title}
              className="group rounded-2xl border border-black/[0.08] bg-white p-7 card-shadow-light flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-black/20"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                  <span>{article.date}</span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-gray-700 font-medium">
                    {article.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-sans font-semibold text-lg lg:text-xl text-[#111111] group-hover:text-blue-600 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm text-[#717784] line-clamp-3 leading-relaxed">
                  {article.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-gray-500 font-medium">
                <span>{article.readTime}</span>
                <span className="text-black group-hover:translate-x-1 transition-transform">
                  Read article →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Read more button */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#111111] px-7 py-3.5 text-xs font-medium text-white transition-all hover:bg-black/85 active:scale-98"
          >
            Read more insights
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
          </a>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CONTACT SECTION */}
      {/* ========================================================================= */}
      <section id="contact" className="relative z-10 px-6 lg:px-10 py-20 sm:py-24 lg:py-28 max-w-4xl mx-auto">
        <div className="rounded-3xl border border-black/[0.08] bg-white p-8 lg:p-14 card-shadow-light">
          <div className="mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Start A Project
            </span>
            <h2 className="mt-2 font-heading text-3xl lg:text-4xl text-[#111111]">
              Have an ambitious idea?
            </h2>
            <p className="mt-2 text-sm lg:text-base text-[#717784]">
              Tell us what you want to build — web, mobile app, cloud, or AI system. We&apos;ll get back to you with clear next steps and an architectural roadmap.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. ICONIC COBALT BLUE CTA (World Labs inspired, clean without heavy illustration) */}
      {/* ========================================================================= */}
      <section className="relative z-10 px-6 lg:px-10 pb-8 pt-10 max-w-7xl mx-auto">
        <div className="relative min-h-[440px] lg:min-h-[500px] w-full rounded-3xl overflow-hidden bg-[#2a679c] flex flex-col justify-between p-5 sm:p-8 lg:p-14 text-white shadow-2xl">
          {/* Subtle Radiant Glow in Center */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(147,197,253,0.35)_0%,rgba(42,103,156,0)_70%)]" />

          {/* Upper Heading & CTA */}
          <div className="relative z-20 text-center max-w-3xl mx-auto pt-6">
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-mono tracking-widest uppercase text-blue-100 backdrop-blur-md mb-4">
              APPS • WEB • CLOUD • AI SOLUTIONS
            </span>

            <h2 className="font-heading text-3xl sm:text-5xl lg:text-7xl tracking-[-0.04em] leading-[1.08] text-white">
              Build the future
              <br />
              with Codrift
            </h2>

            <div className="mt-8 flex justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#111317] px-8 py-4 text-xs font-medium text-white transition-all hover:bg-black active:scale-98 shadow-xl"
              >
                Start a project with us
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
              </a>
            </div>
          </div>

          {/* Left Navigation Stack inside the Blue Container */}
          <div className="relative z-20 mt-auto pt-16">
            <div className="flex flex-col sm:flex-row justify-between items-end gap-8 border-t border-white/15 pt-6">
              <nav className="flex flex-wrap gap-x-5 gap-y-2.5 sm:gap-6 font-sans text-xs sm:text-sm text-white/90">
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
                <a href="#services" className="hover:text-white transition-colors">
                  Web & Mobile Services
                </a>
                <a href="#featured-work" className="hover:text-white transition-colors">
                  Featured Work
                </a>
                <a href="#research" className="hover:text-white transition-colors">
                  Engineering Insights
                </a>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact & Inquiries
                </a>
              </nav>

              <div className="text-left sm:text-right">
                <span className="text-xs font-mono text-white/60 uppercase tracking-widest">
                  Software Engineering Company
                </span>
                <p className="text-sm font-medium text-white/90 mt-0.5">
                  codriftlabs.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 9. SUB-FOOTER (Logo + Copyright + Socials) */}
        {/* ========================================================================= */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 px-4 text-xs text-[#717784]">
          {/* Logo on Left */}
          <div className="flex items-center gap-2">
            <BrandMark className="size-5 text-[#111111]" />
            <span className="font-semibold text-sm text-[#111111] tracking-tight">
              CoDrift Labs
            </span>
          </div>

          {/* Center Copyright */}
          <div className="text-center font-mono text-[11px] uppercase tracking-wider text-gray-500">
            © 2026 CODRIFT LABS. ALL RIGHTS RESERVED.
            <br />
            SOFTWARE ENGINEERING • APPS • WEB • CLOUD • AI SOLUTIONS
          </div>

          {/* Right Social Links */}
          <div className="flex items-center gap-4 text-gray-700">
            {/* X / Twitter */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="hover:text-black transition-colors"
            >
              <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-black transition-colors"
            >
              <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-black transition-colors"
            >
              <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}