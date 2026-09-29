import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans, Instrument_Serif } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans-display", display: "swap" });
const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"], 
  variable: "--font-heading", 
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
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
    <html className={`${dmSans.variable} ${instrumentSerif.variable} scroll-smooth`} lang="en">
      <body className="bg-[#f9f9fb] text-[#111111] font-sans antialiased selection:bg-[#20232a] selection:text-white">
        {children}
      </body>
    </html>
  );
}
