"use client";

import React from "react";

// Surrealist Stone Tower with Celestial Orb & Cumulus Clouds (Manifesto Section)
export function ObservatoryTowerArt({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 800"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="35%" stopColor="#334155" />
          <stop offset="70%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>

        <linearGradient id="cloudGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="40%" stopColor="#fef3c7" />
          <stop offset="80%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8" />
        </linearGradient>

        <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#93c5fd" />
          <stop offset="70%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>

        <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sky Background */}
      <rect width="600" height="800" fill="url(#skyGrad)" />

      {/* Distant Twilight Stars */}
      <g fill="#ffffff" opacity="0.6">
        <circle cx="80" cy="90" r="1.5" />
        <circle cx="150" cy="140" r="1" />
        <circle cx="220" cy="70" r="1.2" />
        <circle cx="480" cy="110" r="1.5" />
        <circle cx="530" cy="80" r="1" />
        <circle cx="390" cy="130" r="1.2" />
      </g>

      {/* Vast Billowing Cumulus Clouds */}
      <circle cx="180" cy="380" r="170" fill="url(#cloudGrad)" opacity="0.95" />
      <circle cx="320" cy="320" r="190" fill="url(#cloudGrad)" opacity="0.9" />
      <circle cx="450" cy="390" r="160" fill="url(#cloudGrad)" opacity="0.85" />
      <circle cx="260" cy="460" r="160" fill="#fef3c7" opacity="0.95" />
      <circle cx="390" cy="480" r="170" fill="#fde68a" opacity="0.9" />

      {/* Sun glow halo behind celestial orb */}
      <circle cx="300" cy="240" r="180" fill="url(#sunHalo)" />

      {/* Grand Classical Stone Tower Structure */}
      {/* Base Archway */}
      <path
        d="M210 800 L210 520 L390 520 L390 800 Z"
        fill="#e2e8f0"
        stroke="#334155"
        strokeWidth="3"
      />
      {/* Stone Arch Opening */}
      <path
        d="M250 800 L250 630 Q300 580 350 630 L350 800 Z"
        fill="#1e293b"
      />

      {/* Mid Tower Tier */}
      <path
        d="M225 520 L225 360 L375 360 L375 520 Z"
        fill="#cbd5e1"
        stroke="#334155"
        strokeWidth="3"
      />
      {/* Balcony / Cornice */}
      <rect x="205" y="505" width="190" height="20" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
      <rect x="215" y="348" width="170" height="20" fill="#94a3b8" stroke="#334155" strokeWidth="2" />

      {/* Decorative Classical Arches on Tower */}
      <g stroke="#475569" strokeWidth="2" fill="none">
        <path d="M245 480 Q265 440 285 480" />
        <path d="M290 480 Q300 440 310 480" />
        <path d="M315 480 Q335 440 355 480" />
        <path d="M250 330 Q300 270 350 330" />
      </g>

      {/* Upper Pedestal for the Celestial Globe */}
      <path
        d="M260 348 L270 270 L330 270 L340 348 Z"
        fill="#cbd5e1"
        stroke="#334155"
        strokeWidth="2.5"
      />

      {/* Brass Armillary Ring Holding the Sphere */}
      <ellipse cx="300" cy="240" rx="85" ry="30" fill="none" stroke="#d97706" strokeWidth="6" />
      <ellipse cx="300" cy="240" rx="90" ry="90" fill="none" stroke="#b45309" strokeWidth="4" />

      {/* Glowing Celestial Glass Orb / Sphere */}
      <circle cx="300" cy="240" r="70" fill="url(#orbGlow)" stroke="#93c5fd" strokeWidth="2" />

      {/* Continents / Specular light inside orb */}
      <ellipse cx="280" cy="225" rx="35" ry="20" fill="#60a5fa" opacity="0.6" />
      <circle cx="275" cy="215" r="16" fill="#ffffff" opacity="0.8" />

      {/* Small Philosophers / Observers at base */}
      <g fill="#0f172a">
        <path d="M190 770 Q192 755 195 770 Z" />
        <circle cx="192" cy="750" r="4" />
        <path d="M220 780 Q223 760 226 780 Z" />
        <circle cx="223" cy="758" r="4" />
        <path d="M375 775 Q378 758 381 775 Z" />
        <circle cx="378" cy="755" r="4" />
      </g>

      {/* Fine Hatching Lines (Classical Woodcut / Moebius Texture) */}
      <g stroke="#334155" strokeWidth="0.8" opacity="0.4">
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={i} x1={225} y1={370 + i * 9} x2={265} y2={370 + i * 9} />
        ))}
      </g>
    </svg>
  );
}

// Iconic World Labs Footer Illustration:
// An enormous circular crystal portal / sphere showcasing alpine mountain ranges & ancient village, cradled between rugged mountain crags!
export function HorizonGlobeFooterArt({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 680"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="portalSky" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#bfdbfe" />
          <stop offset="40%" stopColor="#93c5fd" />
          <stop offset="85%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>

        <linearGradient id="rockGradLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <linearGradient id="rockGradRight" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0b1120" />
        </linearGradient>

        <clipPath id="circlePortal">
          <circle cx="600" cy="340" r="250" />
        </clipPath>
      </defs>

      {/* Background Deep Ocean Cobalt */}
      <rect width="1200" height="680" fill="#2a679c" />

      {/* Outer Sphere Atmospheric Rim Glow */}
      <circle cx="600" cy="340" r="260" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
      <circle cx="600" cy="340" r="254" fill="none" stroke="rgba(191,219,254,0.7)" strokeWidth="2" />

      {/* Inside the Portal Sphere */}
      <g clipPath="url(#circlePortal)">
        {/* Portal Sky */}
        <rect x="350" y="90" width="500" height="500" fill="url(#portalSky)" />

        {/* Fluffy Sunlit Clouds inside portal */}
        <circle cx="580" cy="210" r="75" fill="#ffffff" opacity="0.9" />
        <circle cx="650" cy="220" r="65" fill="#f8fafc" opacity="0.9" />
        <circle cx="520" cy="240" r="55" fill="#f1f5f9" opacity="0.85" />

        {/* Sublime Snow-capped Alpine Mountains */}
        {/* Far Range */}
        <polygon points="400,380 520,240 610,380" fill="#93c5fd" opacity="0.7" />
        <polygon points="560,380 670,220 780,380" fill="#bfdbfe" opacity="0.8" />

        {/* Snow Peaks */}
        <polygon points="520,240 500,280 540,280" fill="#ffffff" />
        <polygon points="670,220 645,260 690,260" fill="#ffffff" />

        {/* Mid Mountain Ridgeline */}
        <polygon points="360,460 480,320 620,460" fill="#475569" />
        <polygon points="580,480 720,290 840,480" fill="#334155" />
        <polygon points="480,320 460,360 510,360" fill="#e2e8f0" />
        <polygon points="720,290 695,335 745,335" fill="#f1f5f9" />

        {/* Ancient Terraced Citadel / Village Perched in Valley */}
        <g fill="#d97706" opacity="0.9">
          <rect x="560" y="420" width="18" height="22" fill="#fed7aa" stroke="#78350f" strokeWidth="1" />
          <polygon points="560,420 569,408 578,420" fill="#dc2626" />

          <rect x="582" y="425" width="22" height="20" fill="#ffedd5" stroke="#78350f" strokeWidth="1" />
          <polygon points="582,425 593,415 604,425" fill="#b91c1c" />

          <rect x="545" y="435" width="16" height="18" fill="#fde68a" stroke="#78350f" strokeWidth="1" />
          <polygon points="545,435 553,425 561,435" fill="#991b1b" />

          <rect x="608" y="430" width="18" height="24" fill="#fef3c7" stroke="#78350f" strokeWidth="1" />
          <polygon points="608,430 617,418 626,430" fill="#ef4444" />
        </g>

        {/* Classical Campanile / Tower in village */}
        <rect x="575" y="390" width="12" height="34" fill="#fed7aa" stroke="#78350f" strokeWidth="1" />
        <polygon points="575,390 581,375 587,390" fill="#991b1b" />

        {/* Glass Specular Glare across portal */}
        <ellipse cx="500" cy="250" rx="90" ry="140" fill="#ffffff" opacity="0.18" transform="rotate(-30 500 250)" />
      </g>

      {/* Rugged Foreground Mountain Crags Framing the Portal (Left & Right Peaks) */}
      {/* Left Crags */}
      <path
        d="M0 680 L0 390 L160 260 L240 340 L340 220 L440 370 L480 480 L490 680 Z"
        fill="url(#rockGradLeft)"
        stroke="#1e293b"
        strokeWidth="3"
      />
      {/* Left Crag Ridges & Highlights */}
      <path d="M160 260 L220 460 L180 680" stroke="#64748b" strokeWidth="2" fill="none" />
      <path d="M340 220 L380 430 L360 680" stroke="#94a3b8" strokeWidth="2.5" fill="none" />

      {/* Right Crags */}
      <path
        d="M1200 680 L1200 370 L1060 240 L970 330 L870 210 L750 380 L710 500 L710 680 Z"
        fill="url(#rockGradRight)"
        stroke="#1e293b"
        strokeWidth="3"
      />
      {/* Right Crag Ridges */}
      <path d="M1060 240 L990 440 L1020 680" stroke="#64748b" strokeWidth="2" fill="none" />
      <path d="M870 210 L820 420 L840 680" stroke="#cbd5e1" strokeWidth="2.5" fill="none" />

      {/* Fine Hatching on Rocks */}
      <g stroke="#0f172a" strokeWidth="1" opacity="0.6">
        <line x1="300" y1="380" x2="330" y2="440" />
        <line x1="315" y1="390" x2="345" y2="450" />
        <line x1="880" y1="370" x2="850" y2="430" />
        <line x1="895" y1="380" x2="865" y2="440" />
      </g>
    </svg>
  );
}

// Studio Cards Art (Community Showcase, Case Studies, Learn)
export function StudioArtwork({ type }: { type: "community" | "case-studies" | "learn" }) {
  if (type === "community") {
    // Creator at candlelit drafting table
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="lampGlow" cx="60%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="50%" stopColor="#ea580c" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="#18181b" />
        <circle cx="240" cy="120" r="140" fill="url(#lampGlow)" />
        {/* Person silhouette sketching */}
        <circle cx="160" cy="110" r="32" fill="#fdba74" />
        <path d="M120 220 Q160 150 200 220 Z" fill="#27272a" />
        <path d="M140 180 L230 200 L250 230" stroke="#fdba74" strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* Drafting Table */}
        <polygon points="60,280 340,240 370,300 40,300" fill="#3f3f46" />
        {/* Glowing blueprint */}
        <polygon points="170,225 290,205 310,255 190,270" fill="#fef08a" opacity="0.9" />
        <line x1="190" y1="230" x2="270" y2="218" stroke="#0284c7" strokeWidth="2" />
        <line x1="200" y1="245" x2="280" y2="232" stroke="#0284c7" strokeWidth="2" />
      </svg>
    );
  }

  if (type === "case-studies") {
    // Mechanical brass robot in grassy meadow with glowing butterfly
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fieldSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#fieldSky)" />
        {/* Meadow Hill */}
        <path d="M0 240 Q200 180 400 220 L400 300 L0 300 Z" fill="#15803d" opacity="0.8" />
        {/* Robot Figure */}
        {/* Head */}
        <rect x="220" y="80" width="46" height="42" rx="10" fill="#d97706" stroke="#78350f" strokeWidth="2" />
        <circle cx="236" cy="98" r="5" fill="#38bdf8" />
        <circle cx="252" cy="98" r="5" fill="#38bdf8" />
        {/* Body & Cape */}
        <path d="M210 128 L276 128 L290 230 L196 230 Z" fill="#b45309" />
        <path d="M200 128 Q180 180 170 230 L216 230 Z" fill="#2563eb" opacity="0.9" />
        {/* Outstretched Hand */}
        <path d="M220 150 L160 140 L130 145" stroke="#d97706" strokeWidth="7" strokeLinecap="round" fill="none" />
        {/* Glowing Butterfly */}
        <circle cx="115" cy="138" r="14" fill="#fde047" opacity="0.4" />
        <path d="M115 138 Q108 126 100 134 Q108 140 115 138 Q122 126 130 134 Q122 140 115 138 Z" fill="#facc15" />
      </svg>
    );
  }

  // Learn: Renaissance Astronomical Workshop with Brass Astrolabe
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1c1917" />
      {/* Stone Arch window looking at stars */}
      <path d="M120 300 L120 100 Q200 30 280 100 L280 300 Z" fill="#0f172a" />
      <circle cx="170" cy="80" r="1.5" fill="#ffffff" />
      <circle cx="230" cy="70" r="2" fill="#ffffff" />
      <circle cx="210" cy="110" r="1" fill="#ffffff" />
      {/* Giant Brass Astrolabe Mechanism */}
      <circle cx="200" cy="150" r="65" fill="none" stroke="#d97706" strokeWidth="5" />
      <circle cx="200" cy="150" r="45" fill="none" stroke="#b45309" strokeWidth="3" />
      <line x1="200" y1="85" x2="200" y2="215" stroke="#f59e0b" strokeWidth="2" />
      <line x1="135" y1="150" x2="265" y2="150" stroke="#f59e0b" strokeWidth="2" />
      {/* Gear teeth */}
      <circle cx="200" cy="150" r="55" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 4" />
      {/* Heavy timber support */}
      <path d="M185 215 L185 300 L215 300 L215 215 Z" fill="#78350f" />
    </svg>
  );
}

// Research Microchip Illustration
export function ResearchMicrochipArt() {
  return (
    <svg viewBox="0 0 400 240" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" fill="#090d16" />
      {/* Isometric Silicon Wafer Package */}
      <polygon points="200,40 340,110 200,180 60,110" fill="#1e293b" stroke="#0ea5e9" strokeWidth="2" />
      <polygon points="60,110 200,180 200,200 60,130" fill="#0f172a" stroke="#0284c7" strokeWidth="1" />
      <polygon points="340,110 200,180 200,200 340,130" fill="#1e293b" stroke="#0284c7" strokeWidth="1" />

      {/* Die cores in isometric */}
      <polygon points="200,70 270,105 200,140 130,105" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
      <polygon points="200,85 240,105 200,125 160,105" fill="#38bdf8" opacity="0.8" />

      {/* Gold Bond Wires */}
      <g stroke="#f59e0b" strokeWidth="1.5" opacity="0.8">
        <line x1="100" y1="90" x2="140" y2="105" />
        <line x1="120" y1="130" x2="160" y2="125" />
        <line x1="280" y1="90" x2="250" y2="100" />
        <line x1="290" y1="130" x2="250" y2="120" />
      </g>
    </svg>
  );
}

// Research Lab Signing Illustration
export function ResearchCollaborationArt() {
  return (
    <svg viewBox="0 0 400 240" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" fill="#1e293b" />
      <rect x="80" y="50" width="110" height="150" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <rect x="210" y="50" width="110" height="150" rx="4" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      {/* Signature lines */}
      <line x1="100" y1="170" x2="170" y2="170" stroke="#334155" strokeWidth="2" />
      <line x1="230" y1="170" x2="300" y2="170" stroke="#334155" strokeWidth="2" />
      <path d="M105 165 Q125 150 145 168 T165 165" fill="none" stroke="#2563eb" strokeWidth="2.5" />
      <path d="M235 165 Q255 150 275 168 T295 165" fill="none" stroke="#dc2626" strokeWidth="2.5" />
      {/* Lab emblem on document */}
      <circle cx="135" cy="85" r="14" fill="#e2e8f0" />
      <circle cx="265" cy="85" r="14" fill="#e2e8f0" />
    </svg>
  );
}

// Research Symposium / Round Table
export function ResearchSymposiumArt() {
  return (
    <svg viewBox="0 0 400 240" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" fill="#0f172a" />
      {/* Conference Table in Perspective */}
      <ellipse cx="200" cy="140" rx="140" ry="55" fill="#334155" stroke="#64748b" strokeWidth="2" />
      {/* Centerpiece microphone & water glasses */}
      <ellipse cx="200" cy="130" rx="40" ry="15" fill="#1e293b" />
      <circle cx="200" cy="120" r="5" fill="#38bdf8" />
      {/* Audience / Scientists Silhouettes */}
      <circle cx="100" cy="90" r="16" fill="#64748b" />
      <circle cx="160" cy="80" r="16" fill="#64748b" />
      <circle cx="240" cy="80" r="16" fill="#64748b" />
      <circle cx="300" cy="90" r="16" fill="#64748b" />
    </svg>
  );
}
