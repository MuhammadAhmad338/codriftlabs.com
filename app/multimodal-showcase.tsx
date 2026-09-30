"use client";

import React, { useState } from "react";
import Image from "next/image";

type SolutionTab = {
  id: string;
  category: string;
  title: string;
  description: string;
  badge: string;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
  metrics: string[];
  techStack: string[];
};

const solutionTabs: SolutionTab[] = [
  {
    id: "web",
    category: "WEB PLATFORMS & SAAS",
    title: "High-Performance Web Platforms",
    description: "Scalable web platforms, enterprise SaaS portals, and responsive web applications engineered for speed, conversion, and global availability.",
    badge: "Next.js • React • TypeScript",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Edge API"],
    imageSrc: "/projects/loomflow-inventory.png",
    imageAlt: "LoomFlow SaaS & Operations Web Platform",
    metrics: ["Sub-second TTFB", "100% Responsive", "SEO Optimized"],
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL"],
  },
  {
    id: "apps",
    category: "MOBILE APPLICATIONS",
    title: "iOS & Android Mobile Apps",
    description: "Native and cross-platform mobile experiences with fluid gestures, offline-first local storage, push notifications, and biometric security.",
    badge: "React Native • Flutter • Swift",
    tags: ["React Native", "Flutter", "iOS & Android", "Offline Sync", "In-App Purchases"],
    imageSrc: "/projects/kestrel-vpn.png",
    imageAlt: "Kestrel Mobile App by Codrift Labs",
    metrics: ["60 FPS Animation", "Zero Crash Target", "Multi-platform"],
    techStack: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    id: "cloud",
    category: "CLOUD ARCHITECTURE & DEVOPS",
    title: "Resilient Cloud & DevOps",
    description: "Secure infrastructure on AWS and Google Cloud, Kubernetes container clusters, microservices, automated CI/CD pipelines, and zero-downtime releases.",
    badge: "AWS • Docker • Kubernetes",
    tags: ["AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "Redis Caching"],
    imageSrc: "/projects/devkittools-web.webp",
    imageAlt: "Cloud Infrastructure and Developer Platform",
    metrics: ["99.99% Availability", "Auto-scaling", "Multi-region"],
    techStack: ["AWS", "Docker", "Kubernetes", "Terraform"],
  },
  {
    id: "ai",
    category: "AI & AGENTIC SYSTEMS",
    title: "AI Agents & Intelligent Automation",
    description: "Production LLM integrations, retrieval-augmented generation (RAG), custom AI chatbots, workflow automation, and multi-agent systems tailored to your business.",
    badge: "OpenAI • LangChain • RAG",
    tags: ["AI Agents", "OpenAI API", "RAG Pipelines", "LangChain", "Vector DBs", "Workflow Automation"],
    imageSrc: "/projects/resumely.webp",
    imageAlt: "Resumely AI Career SaaS Platform",
    metrics: ["Smart Reasoning", "Autonomous Workflows", "Strict Safeguards"],
    techStack: ["Python", "OpenAI", "LangChain", "Pinecone"],
  },
];

export function MultimodalShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const current = solutionTabs[activeTab];

  return (
    <section className="mx-auto w-full max-w-7xl px-6 lg:px-10 py-16 lg:py-28">
      {/* Section Header */}
      <div className="mb-14 text-center max-w-3xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-widest text-gray-500">
          Our Core Capabilities
        </span>
        <h2 className="mt-2 font-heading text-4xl lg:text-[60px] tracking-[-0.05em] leading-[1.1] text-[#111111]">
          From idea to production software
        </h2>
        <p className="mt-4 text-base lg:text-lg text-[#717784] font-normal leading-relaxed">
          CoDrift Labs engineers resilient web platforms, native mobile apps, and scalable cloud solutions — accelerated with intelligent AI agents.
        </p>
      </div>

      {/* Main Split Grid */}
      <div className="flex flex-col-reverse lg:flex-row items-stretch gap-8 lg:gap-12">
        {/* Left Side: Accordion Tabs */}
        <div className="flex w-full lg:w-[45%] flex-col justify-center">
          <ul className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {solutionTabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              return (
                <li
                  key={tab.id}
                  onClick={() => setActiveTab(idx)}
                  className={`group cursor-pointer py-5 transition-all duration-200 ${
                    isActive ? "opacity-100" : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`size-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-[#111111] ring-4 ring-black/10 scale-125"
                          : "bg-transparent border border-black/30 group-hover:border-black"
                      }`}
                    />
                    <div>
                      <span className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                        {tab.category}
                      </span>
                      <h3 className="font-heading text-2xl lg:text-[28px] tracking-[-0.03em] text-[#111111]">
                        {tab.title}
                      </h3>
                    </div>
                  </div>

                  {/* Accordion expand */}
                  {isActive && (
                    <div className="mt-3 pl-5 animate-in fade-in slide-in-from-top-2 duration-300">
                      <p className="text-sm lg:text-base text-[#717784] leading-relaxed mb-4">
                        {tab.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {tab.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-black/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-gray-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* CTA Button */}
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3.5 text-xs font-medium text-white transition-all hover:bg-black/85 active:scale-98 shadow-sm"
            >
              Start building with us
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

        {/* Right Side: High-Detail Image & Project Preview Frame */}
        <div className="relative w-full lg:w-[55%] min-h-[360px] sm:min-h-[400px] lg:min-h-[480px] rounded-2xl border border-black/[0.08] bg-[#fdfdfd] p-4 sm:p-5 lg:p-7 card-shadow-light flex flex-col justify-between overflow-hidden">
          {/* Top Card Bar */}
          <div className="flex items-center justify-between border-b border-black/[0.06] pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-red-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-green-400" />
              <span className="ml-2 font-mono text-[11px] text-gray-500 uppercase tracking-wider hidden sm:inline">
                codrift://showcase/{current.id}
              </span>
            </div>
            <span className="rounded-full bg-black/5 px-2.5 py-0.5 font-mono text-[10px] text-gray-600 hidden xs:inline sm:inline">
              {current.badge}
            </span>
          </div>

          {/* Real Project Image View */}
          <div className="relative my-auto w-full h-[240px] sm:h-[280px] lg:h-[300px] rounded-xl overflow-hidden border border-black/[0.08] bg-gray-100 group">
            <Image
              src={current.imageSrc}
              alt={current.imageAlt}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

            {/* Bottom Caption inside Image */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
              <div>
                <span className="text-[10px] uppercase font-mono text-gray-300">
                  Featured Deployment
                </span>
                <h4 className="text-sm font-semibold tracking-tight">
                  {current.imageAlt}
                </h4>
              </div>
              <span className="rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-medium text-white">
                Live in Production
              </span>
            </div>
          </div>

          {/* Bottom Card Footer with Metrics & Stack */}
          <div className="mt-4 pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {current.metrics.map((m) => (
                <span key={m} className="font-mono text-[10px] sm:text-[11px] text-gray-700 flex items-center gap-1">
                  <span className="size-1 rounded-full bg-blue-600" />
                  {m}
                </span>
              ))}
            </div>
            <span className="font-mono text-[11px] text-gray-400 hidden sm:inline">
              CoDrift Labs Delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
