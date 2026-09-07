import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://codriftlabs.com"),
  title: "CoDrift Labs | Software Engineering & AI Solutions",
  description: "CoDrift Labs builds modern software, SaaS products, mobile apps, AI agents, and intelligent automation for startups and ambitious businesses.",
  keywords: ["software development company", "AI solutions", "SaaS development", "AI agents", "workflow automation", "Pakistan software company"],
  openGraph: { title: "CoDrift Labs | Build what's next", description: "Software engineering and AI systems for ambitious companies.", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "CoDrift Labs — We build the software behind what's next." }] },
  twitter: { card: "summary_large_image", title: "CoDrift Labs | Build what's next", description: "Software engineering and AI systems for ambitious companies.", images: ["/og.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className="scroll-smooth" lang="en">
      <body className="bg-paper font-sans text-ink antialiased selection:bg-coral selection:text-cream">{children}</body>
    </html>
  );
}
