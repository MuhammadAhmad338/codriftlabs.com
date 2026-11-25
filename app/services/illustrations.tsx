import type { IllustrationKind } from "../services-data";

/* Shared SVG defs: brand gradient + soft glow */
function Defs() {
  return (
    <defs>
      <linearGradient id="g-brand" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
      <linearGradient id="g-card" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#16213a" />
        <stop offset="100%" stopColor="#0e1628" />
      </linearGradient>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

const card = { fill: "url(#g-card)", stroke: "rgba(255,255,255,0.12)", strokeWidth: 1.5 };
const line = "rgba(255,255,255,0.14)";

function Web() {
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustration of a responsive web application with code">
      <Defs />
      {/* browser */}
      <rect x="20" y="30" width="400" height="280" rx="18" {...card} />
      <rect x="20" y="30" width="400" height="40" rx="18" fill="rgba(255,255,255,0.04)" />
      <circle cx="46" cy="50" r="5" fill="#f87171" /><circle cx="64" cy="50" r="5" fill="#fbbf24" /><circle cx="82" cy="50" r="5" fill="#34d399" />
      <rect x="110" y="42" width="220" height="16" rx="8" fill="rgba(255,255,255,0.06)" />
      {/* hero block */}
      <rect x="44" y="92" width="190" height="16" rx="6" fill="url(#g-brand)" />
      <rect x="44" y="118" width="150" height="10" rx="5" fill={line} />
      <rect x="44" y="136" width="170" height="10" rx="5" fill={line} />
      <rect x="44" y="160" width="80" height="26" rx="13" fill="url(#g-brand)" />
      <rect x="258" y="90" width="138" height="100" rx="12" fill="rgba(96,165,250,0.12)" stroke="rgba(96,165,250,0.35)" />
      <path d="M272 170 l28 -34 l22 22 l18 -16 l36 28" fill="none" stroke="url(#g-brand)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="draw-line" />
      {/* cards row */}
      {[44, 166, 288].map((x) => (
        <g key={x}>
          <rect x={x} y="210" width="108" height="76" rx="10" fill="rgba(255,255,255,0.04)" stroke={line} />
          <rect x={x + 12} y="224" width="28" height="28" rx="8" fill="rgba(56, 189, 248,0.25)" />
          <rect x={x + 12} y="262" width="70" height="8" rx="4" fill={line} />
        </g>
      ))}
      {/* code window */}
      <g className="animate-float">
        <rect x="300" y="250" width="200" height="140" rx="16" fill="#0a1020" stroke="rgba(56, 189, 248,0.4)" strokeWidth="1.5" />
        <text x="318" y="282" fontFamily="monospace" fontSize="12" fill="#38bdf8">export default</text>
        <text x="318" y="302" fontFamily="monospace" fontSize="12" fill="#60a5fa">  function Page() {"{"}</text>
        <text x="318" y="322" fontFamily="monospace" fontSize="12" fill="#cbd5e1">    return &lt;App /&gt;</text>
        <text x="318" y="342" fontFamily="monospace" fontSize="12" fill="#60a5fa">  {"}"}</text>
        <rect x="318" y="356" width="60" height="16" rx="8" fill="rgba(52,211,153,0.18)" />
        <text x="327" y="368" fontFamily="monospace" fontSize="10" fill="#34d399">200 OK</text>
      </g>
      {/* mobile breakpoint */}
      <g className="animate-float [animation-delay:1.2s]">
        <rect x="0" y="250" width="86" height="150" rx="16" fill="#0a1020" stroke="rgba(96,165,250,0.4)" strokeWidth="1.5" />
        <rect x="14" y="272" width="58" height="10" rx="5" fill="url(#g-brand)" />
        <rect x="14" y="290" width="44" height="6" rx="3" fill={line} />
        <rect x="14" y="306" width="58" height="40" rx="8" fill="rgba(96,165,250,0.15)" />
        <rect x="14" y="356" width="58" height="18" rx="9" fill="url(#g-brand)" />
      </g>
    </svg>
  );
}

function Phone({ x, y, variant }: { x: number; y: number; variant: 0 | 1 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="170" height="340" rx="30" fill="#0a1020" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
      <rect x="62" y="12" width="46" height="12" rx="6" fill="rgba(255,255,255,0.1)" />
      {variant === 0 ? (
        <>
          <text x="20" y="56" fontFamily="sans-serif" fontSize="11" fill="#94a3b8">Good morning</text>
          <rect x="20" y="64" width="110" height="14" rx="6" fill="#e2e8f0" />
          <rect x="20" y="92" width="130" height="90" rx="16" fill="url(#g-brand)" />
          <path d="M34 160 q20 -30 40 -10 t40 -20 t30 6" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="3" strokeLinecap="round" className="draw-line" />
          {[196, 236, 276].map((yy) => (
            <g key={yy}>
              <rect x="20" y={yy} width="130" height="32" rx="10" fill="rgba(255,255,255,0.05)" />
              <circle cx="38" cy={yy + 16} r="8" fill="rgba(56, 189, 248,0.4)" />
              <rect x="54" y={yy + 12} width="60" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
            </g>
          ))}
        </>
      ) : (
        <>
          <circle cx="85" cy="120" r="56" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
          <circle cx="85" cy="120" r="56" fill="none" stroke="url(#g-brand)" strokeWidth="10" strokeLinecap="round" strokeDasharray="250 352" transform="rotate(-90 85 120)" className="draw-ring" />
          <text x="85" y="118" textAnchor="middle" fontFamily="sans-serif" fontSize="22" fontWeight="700" fill="#fff">72%</text>
          <text x="85" y="136" textAnchor="middle" fontFamily="sans-serif" fontSize="10" fill="#94a3b8">weekly goal</text>
          <rect x="20" y="200" width="130" height="44" rx="12" fill="rgba(255,255,255,0.05)" />
          <rect x="34" y="214" width="70" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
          <rect x="34" y="228" width="44" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
          <rect x="20" y="284" width="130" height="34" rx="17" fill="url(#g-brand)" />
          <text x="85" y="305" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#fff">Continue</text>
        </>
      )}
    </g>
  );
}

function Mobile() {
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustration of iOS and Android mobile app screens">
      <Defs />
      <circle cx="260" cy="210" r="170" fill="url(#g-brand)" opacity="0.12" filter="url(#glow)" />
      <g className="animate-float"><Phone x={90} y={50} variant={0} /></g>
      <g className="animate-float [animation-delay:1.5s]"><Phone x={270} y={20} variant={1} /></g>
      {/* notification */}
      <g className="animate-float [animation-delay:0.8s]">
        <rect x="300" y="350" width="200" height="54" rx="14" fill="#16213a" stroke="rgba(255,255,255,0.15)" />
        <rect x="314" y="364" width="26" height="26" rx="8" fill="url(#g-brand)" />
        <rect x="350" y="368" width="100" height="8" rx="4" fill="rgba(255,255,255,0.4)" />
        <rect x="350" y="382" width="70" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
      </g>
    </svg>
  );
}

function DevOps() {
  const stages = ["Code", "Build", "Test", "Deploy", "Monitor"];
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustration of an automated CI/CD pipeline from code to monitoring">
      <Defs />
      {/* infinity loop */}
      <path
        d="M140 140 C 80 80, 20 140, 80 190 C 120 225, 170 160, 260 140 C 350 120, 400 55, 440 90 C 500 140, 440 210, 380 190 C 330 175, 300 120, 260 140"
        fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" strokeLinecap="round"
      />
      <path
        d="M140 140 C 80 80, 20 140, 80 190 C 120 225, 170 160, 260 140 C 350 120, 400 55, 440 90 C 500 140, 440 210, 380 190 C 330 175, 300 120, 260 140"
        fill="none" stroke="url(#g-brand)" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 14" className="flow-dash" filter="url(#glow)"
      />
      <text x="96" y="146" fontFamily="sans-serif" fontSize="15" fontWeight="700" fill="#e2e8f0">Dev</text>
      <text x="398" y="146" fontFamily="sans-serif" fontSize="15" fontWeight="700" fill="#e2e8f0">Ops</text>

      {/* pipeline */}
      <rect x="20" y="262" width="480" height="130" rx="18" {...card} />
      <text x="40" y="290" fontFamily="monospace" fontSize="11" fill="#94a3b8">pipeline · main · #482</text>
      <rect x="400" y="278" width="80" height="18" rx="9" fill="rgba(52,211,153,0.15)" />
      <text x="412" y="291" fontFamily="monospace" fontSize="10" fill="#34d399">● passing</text>
      <line x1="70" y1="340" x2="450" y2="340" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
      <line x1="70" y1="340" x2="450" y2="340" stroke="url(#g-brand)" strokeWidth="3" className="progress-line" />
      {stages.map((s, i) => {
        const x = 70 + i * 95;
        return (
          <g key={s}>
            <circle cx={x} cy="340" r="16" fill="#0a1020" stroke="url(#g-brand)" strokeWidth="2.5" />
            <path d={`M${x - 6} 340 l4 5 l9 -10`} fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x={x} y="374" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#cbd5e1">{s}</text>
          </g>
        );
      })}
      {/* container badges */}
      <g className="animate-float">
        <rect x="200" y="196" width="120" height="40" rx="12" fill="#16213a" stroke="rgba(96,165,250,0.4)" />
        <rect x="214" y="208" width="16" height="16" rx="4" fill="#60a5fa" />
        <text x="238" y="221" fontFamily="monospace" fontSize="11" fill="#e2e8f0">image:v2.4</text>
      </g>
    </svg>
  );
}

function Kubernetes() {
  const nodes = [
    { x: 30, y: 250 },
    { x: 190, y: 250 },
    { x: 350, y: 250 },
  ];
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustration of a Kubernetes cluster with a control plane, nodes and pods">
      <Defs />
      {/* control plane */}
      <g>
        <rect x="160" y="30" width="200" height="110" rx="18" {...card} />
        <polygon
          points="260,52 280,62 285,84 271,102 249,102 235,84 240,62"
          fill="none" stroke="url(#g-brand)" strokeWidth="3" filter="url(#glow)" className="spin-slow" style={{ transformOrigin: "260px 78px" }}
        />
        <circle cx="260" cy="78" r="6" fill="url(#g-brand)" />
        <text x="260" y="126" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#cbd5e1">Control plane</text>
      </g>
      {/* connections */}
      {nodes.map((n, i) => (
        <path key={i} d={`M260 140 C 260 190, ${n.x + 70} 200, ${n.x + 70} 250`} fill="none" stroke="url(#g-brand)" strokeWidth="2" strokeDasharray="6 8" className="flow-dash" />
      ))}
      {/* worker nodes */}
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x} y={n.y} width="140" height="140" rx="16" {...card} />
          <text x={n.x + 16} y={n.y + 26} fontFamily="monospace" fontSize="11" fill="#94a3b8">node-{i + 1}</text>
          <circle cx={n.x + 122} cy={n.y + 22} r="4" fill="#34d399" />
          {[0, 1, 2, 3].map((p) => {
            const px = n.x + 16 + (p % 2) * 58;
            const py = n.y + 42 + Math.floor(p / 2) * 46;
            const scaling = i === 2 && p === 3;
            return (
              <g key={p} className={scaling ? "pod-scale" : undefined} style={scaling ? { transformOrigin: `${px + 25}px ${py + 18}px` } : undefined}>
                <rect x={px} y={py} width="50" height="36" rx="9" fill={scaling ? "rgba(52,211,153,0.15)" : "rgba(96,165,250,0.12)"} stroke={scaling ? "rgba(52,211,153,0.6)" : "rgba(96,165,250,0.4)"} strokeDasharray={scaling ? "4 3" : undefined} />
                <rect x={px + 10} y={py + 10} width="16" height="16" rx="4" fill={scaling ? "#34d399" : "url(#g-brand)"} opacity="0.85" />
              </g>
            );
          })}
        </g>
      ))}
      <g className="animate-float">
        <rect x="380" y="170" width="130" height="34" rx="17" fill="#16213a" stroke="rgba(52,211,153,0.5)" />
        <text x="445" y="191" textAnchor="middle" fontFamily="monospace" fontSize="11" fill="#34d399">↑ autoscaling</text>
      </g>
    </svg>
  );
}

function AI() {
  const left = [80, 160, 240, 320];
  const mid = [120, 210, 300];
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustration of an AI agent connecting data sources to actions">
      <Defs />
      {/* network */}
      {left.map((ly) => mid.map((my) => <line key={`${ly}-${my}`} x1="70" y1={ly} x2="200" y2={my} stroke="rgba(255,255,255,0.08)" />))}
      {mid.map((my) => <line key={`m-${my}`} x1="200" y1={my} x2="300" y2="210" stroke="rgba(255,255,255,0.1)" />)}
      {left.map((ly, i) => <line key={`f-${ly}`} x1="70" y1={ly} x2="200" y2={mid[i % 3]} stroke="url(#g-brand)" strokeWidth="2" strokeDasharray="5 8" className="flow-dash" />)}
      {left.map((ly) => <circle key={`l-${ly}`} cx="70" cy={ly} r="9" fill="#0a1020" stroke="rgba(96,165,250,0.6)" strokeWidth="2" />)}
      {mid.map((my) => <circle key={`c-${my}`} cx="200" cy={my} r="11" fill="#0a1020" stroke="rgba(56, 189, 248,0.7)" strokeWidth="2" />)}
      {/* agent core */}
      <circle cx="300" cy="210" r="56" fill="url(#g-brand)" opacity="0.18" filter="url(#glow)" className="pulse-soft" />
      <circle cx="300" cy="210" r="38" fill="#0a1020" stroke="url(#g-brand)" strokeWidth="3" />
      <text x="300" y="216" textAnchor="middle" fontFamily="sans-serif" fontSize="16" fontWeight="800" fill="#fff">AI</text>
      {/* chat / actions */}
      <g className="animate-float">
        <rect x="360" y="70" width="150" height="60" rx="14" {...card} />
        <text x="374" y="94" fontFamily="sans-serif" fontSize="11" fill="#94a3b8">Ask your docs</text>
        <rect x="374" y="104" width="110" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
      </g>
      <g className="animate-float [animation-delay:1s]">
        <rect x="380" y="180" width="130" height="60" rx="14" {...card} />
        <text x="394" y="204" fontFamily="monospace" fontSize="11" fill="#38bdf8">{"{ \"intent\": "}</text>
        <text x="394" y="222" fontFamily="monospace" fontSize="11" fill="#60a5fa">{"  \"refund\" }"}</text>
      </g>
      <g className="animate-float [animation-delay:2s]">
        <rect x="360" y="290" width="150" height="60" rx="14" {...card} />
        <circle cx="382" cy="320" r="10" fill="rgba(52,211,153,0.2)" />
        <path d="M377 320 l4 4 l7 -8" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="400" y="316" fontFamily="sans-serif" fontSize="11" fill="#e2e8f0">Ticket updated</text>
        <text x="400" y="332" fontFamily="sans-serif" fontSize="10" fill="#94a3b8">via CRM API</text>
      </g>
      {[100, 210, 320].map((y) => <path key={y} d={`M338 210 C 350 210, 350 ${y}, 360 ${y}`} fill="none" stroke="rgba(56, 189, 248,0.4)" strokeWidth="1.5" />)}
      <text x="70" y="370" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fill="#94a3b8">Your data</text>
      <text x="300" y="300" textAnchor="middle" fontFamily="sans-serif" fontSize="11" fill="#94a3b8">Agent</text>
    </svg>
  );
}

function Design() {
  return (
    <svg viewBox="0 0 520 420" className="h-full w-full" role="img" aria-label="Illustration of a wireframe becoming a finished interface design">
      <Defs />
      {/* wireframe */}
      <g>
        <rect x="20" y="60" width="200" height="300" rx="18" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="6 6" />
        <rect x="40" y="84" width="120" height="12" rx="4" fill="none" stroke="rgba(255,255,255,0.3)" />
        <rect x="40" y="110" width="160" height="90" rx="10" fill="none" stroke="rgba(255,255,255,0.3)" />
        <line x1="40" y1="110" x2="200" y2="200" stroke="rgba(255,255,255,0.2)" /><line x1="200" y1="110" x2="40" y2="200" stroke="rgba(255,255,255,0.2)" />
        <rect x="40" y="216" width="160" height="10" rx="4" fill="none" stroke="rgba(255,255,255,0.3)" />
        <rect x="40" y="234" width="120" height="10" rx="4" fill="none" stroke="rgba(255,255,255,0.3)" />
        <rect x="40" y="310" width="160" height="30" rx="15" fill="none" stroke="rgba(255,255,255,0.3)" />
        <text x="120" y="390" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#94a3b8">Wireframe</text>
      </g>
      {/* arrow */}
      <path d="M232 210 h46" stroke="url(#g-brand)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 7" className="flow-dash" />
      <path d="M272 200 l10 10 l-10 10" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* final UI */}
      <g className="animate-float">
        <rect x="296" y="40" width="210" height="320" rx="22" {...card} />
        <rect x="316" y="64" width="110" height="14" rx="6" fill="#e2e8f0" />
        <rect x="316" y="94" width="170" height="100" rx="14" fill="url(#g-brand)" />
        <circle cx="356" cy="144" r="22" fill="rgba(255,255,255,0.25)" />
        <rect x="390" y="132" width="76" height="10" rx="5" fill="rgba(255,255,255,0.7)" />
        <rect x="390" y="150" width="50" height="8" rx="4" fill="rgba(255,255,255,0.45)" />
        <rect x="316" y="210" width="170" height="10" rx="5" fill="rgba(255,255,255,0.3)" />
        <rect x="316" y="228" width="130" height="10" rx="5" fill="rgba(255,255,255,0.18)" />
        <rect x="316" y="300" width="170" height="36" rx="18" fill="url(#g-brand)" />
        <text x="401" y="323" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#fff">Get started</text>
        <text x="401" y="390" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#94a3b8">Final UI</text>
      </g>
      {/* palette */}
      <g className="animate-float [animation-delay:1.2s]">
        <rect x="200" y="12" width="120" height="36" rx="18" fill="#16213a" stroke="rgba(255,255,255,0.15)" />
        {["#60a5fa", "#38bdf8", "#7dd3fc", "#34d399"].map((c, i) => <circle key={c} cx={222 + i * 26} cy="30" r="8" fill={c} />)}
      </g>
    </svg>
  );
}

export function ServiceIllustration({ kind }: { kind: IllustrationKind }) {
  switch (kind) {
    case "web": return <Web />;
    case "mobile": return <Mobile />;
    case "devops": return <DevOps />;
    case "kubernetes": return <Kubernetes />;
    case "ai": return <AI />;
    case "design": return <Design />;
  }
}

/** Small line icons for service cards. */
export function ServiceIcon({ kind, className = "size-6" }: { kind: IllustrationKind; className?: string }) {
  const paths: Record<IllustrationKind, React.ReactNode> = {
    web: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 14l-2 2 2 2M16 14l2 2-2 2" /></>,
    mobile: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
    devops: <path d="M12 12c-2-3-4-5-6.5-5a5 5 0 0 0 0 10c2.5 0 4.5-2 6.5-5Zm0 0c2 3 4 5 6.5 5a5 5 0 0 0 0-10c-2.5 0-4.5 2-6.5 5Z" />,
    kubernetes: <><path d="M12 2 20.5 6.5v9L12 22l-8.5-6.5v-9L12 2Z" /><circle cx="12" cy="12" r="3" /></>,
    ai: <><circle cx="12" cy="12" r="3" /><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3m0-14-3 3m-8 8-3 3" /></>,
    design: <><path d="M12 19l7-7 3 3-7 7-3-3Z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" /><circle cx="11" cy="11" r="2" /></>,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}
