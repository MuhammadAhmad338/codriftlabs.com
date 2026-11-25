import type { Metadata } from "next";
import "./globals.css";
import { CookieBanner } from "./cookie-banner";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans-display", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codriftlabs.com"),
  title: "CoDrift Labs | Software Engineering & AI Solutions",
  description: "CoDrift Labs builds modern software, SaaS products, mobile apps, AI agents, and intelligent automation for startups and ambitious businesses.",
  keywords: ["software development company", "AI solutions", "SaaS development", "AI agents", "workflow automation", "Pakistan software company"],
  openGraph: { title: "CoDrift Labs | Build what's next", description: "Software engineering and AI systems for ambitious companies.", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "CoDrift Labs — We build the software behind what's next." }] },
  twitter: { card: "summary_large_image", title: "CoDrift Labs | Build what's next", description: "Software engineering and AI systems for ambitious companies.", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${dmSans.variable} ${jakarta.variable} scroll-smooth`} lang="en">
      <body className="bg-white text-[#0b1220] font-sans antialiased">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
