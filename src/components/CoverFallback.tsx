export function CoverFallback({ kind }: { kind: 'genealogy' | 'tea' | 'dota' }) {
  if (kind === 'genealogy') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141914] via-[#101411] to-[#1a1812] p-6">
        <svg viewBox="0 0 360 200" className="h-full w-full max-w-[320px]" fill="none">
          {/* Subtle grid */}
          <path d="M0 100H360M180 0V200" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="3 4" />
          {/* Family tree connectors */}
          <path d="M180 48V82M180 82H95V112M180 82H265V112M95 142V156M265 142V156" stroke="#22c55e" strokeOpacity="0.45" strokeWidth="1.75" />
          <path d="M95 142H60V162M95 142H130V162M265 142H230V162M265 142H300V162" stroke="#f4f3ee" strokeOpacity="0.22" strokeWidth="1.25" />
          {/* Root ancestor node */}
          <rect x="130" y="22" width="100" height="28" rx="6" fill="#182119" stroke="#22c55e" strokeOpacity="0.7" />
          <text x="180" y="40" textAnchor="middle" fill="#e5f5e8" fontSize="10" fontFamily="Geist Mono, monospace">GEN I · ROOT</text>
          {/* Gen 2 nodes */}
          <rect x="52" y="112" width="86" height="28" rx="6" fill="#1a1a17" stroke="#f4f3ee" strokeOpacity="0.28" />
          <text x="95" y="130" textAnchor="middle" fill="#d6d3c8" fontSize="9.5" fontFamily="Geist Mono, monospace">BRANCH A</text>
          <rect x="222" y="112" width="86" height="28" rx="6" fill="#1a1a17" stroke="#f4f3ee" strokeOpacity="0.28" />
          <text x="265" y="130" textAnchor="middle" fill="#d6d3c8" fontSize="9.5" fontFamily="Geist Mono, monospace">BRANCH B</text>
          {/* Gen 3 dots */}
          {[60, 130, 230, 300].map((x) => (
            <circle key={x} cx={x} cy="166" r="6" fill="#22c55e" fillOpacity="0.22" stroke="#22c55e" strokeWidth="1.5" />
          ))}
        </svg>
        <span className="absolute right-3 bottom-3 rounded border border-white/10 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-white/70">
          Interactive Tree · VI/EN
        </span>
      </div>
    )
  }

  if (kind === 'tea') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1f160f] via-[#151210] to-[#121622] p-6">
        <svg viewBox="0 0 360 200" className="h-full w-full max-w-[320px]" fill="none">
          {/* Minimal phone mockup */}
          <rect x="128" y="16" width="104" height="168" rx="16" fill="#181614" stroke="#f59e0b" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="164" y="24" width="32" height="4" rx="2" fill="#ffffff" fillOpacity="0.18" />
          {/* Header pill */}
          <rect x="140" y="38" width="80" height="18" rx="5" fill="#f59e0b" fillOpacity="0.18" />
          <text x="180" y="50" textAnchor="middle" fill="#fbbf24" fontSize="8.5" fontFamily="Geist Mono, monospace">ZALO MINI APP</text>
          {/* Product cards */}
          <rect x="140" y="66" width="80" height="32" rx="6" fill="#24211e" stroke="#ffffff" strokeOpacity="0.08" />
          <circle cx="154" cy="82" r="7" fill="#d97706" fillOpacity="0.7" />
          <rect x="166" y="76" width="44" height="4" rx="2" fill="#f4f3ee" fillOpacity="0.6" />
          <rect x="166" y="84" width="28" height="3.5" rx="1.5" fill="#f4f3ee" fillOpacity="0.25" />

          <rect x="140" y="106" width="80" height="32" rx="6" fill="#24211e" stroke="#ffffff" strokeOpacity="0.08" />
          <circle cx="154" cy="122" r="7" fill="#3b82f6" fillOpacity="0.65" />
          <rect x="166" y="116" width="40" height="4" rx="2" fill="#f4f3ee" fillOpacity="0.6" />
          <rect x="166" y="124" width="32" height="3.5" rx="1.5" fill="#f4f3ee" fillOpacity="0.25" />

          {/* Order CTA */}
          <rect x="140" y="148" width="80" height="22" rx="6" fill="#d97706" />
          <text x="180" y="162" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="600" fontFamily="Geist, sans-serif">30s Checkout</text>
        </svg>
        <span className="absolute right-3 bottom-3 rounded border border-white/10 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-white/70">
          Mobile Prototype
        </span>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b1214] via-[#131114] to-[#11151d] p-6">
      <svg viewBox="0 0 360 200" className="h-full w-full max-w-[320px]" fill="none">
        <rect x="52" y="28" width="256" height="144" rx="10" fill="#171518" stroke="#ffffff" strokeOpacity="0.12" />
        <circle cx="70" cy="44" r="3.5" fill="#ef4444" fillOpacity="0.8" />
        <circle cx="82" cy="44" r="3.5" fill="#f59e0b" fillOpacity="0.8" />
        <circle cx="94" cy="44" r="3.5" fill="#22c55e" fillOpacity="0.8" />
        <line x1="52" y1="58" x2="308" y2="58" stroke="#ffffff" strokeOpacity="0.08" />
        <text x="72" y="82" fill="#f87171" fontSize="11" fontFamily="Geist Mono, monospace"># awesome-dota2-resources</text>
        <text x="72" y="106" fill="#d4d4d8" fontSize="9.5" fontFamily="Geist Mono, monospace">- Analytics · OpenDota / Stratz</text>
        <text x="72" y="126" fill="#d4d4d8" fontSize="9.5" fontFamily="Geist Mono, monospace">- Coaching  · Replay Breakdowns</text>
        <text x="72" y="146" fill="#d4d4d8" fontSize="9.5" fontFamily="Geist Mono, monospace">- Guides    · Beginner to Immortal</text>
      </svg>
      <span className="absolute right-3 bottom-3 rounded border border-white/10 bg-black/45 px-2 py-0.5 font-mono text-[10px] text-white/70">
        Open-Source Index
      </span>
    </div>
  )
}
