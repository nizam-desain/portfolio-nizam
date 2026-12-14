// Original toy-race animation: two die-cast style cars loop an orange track
// beside a gold trophy and twinkling sparkles. Pure SVG + SMIL/CSS, no images, no brand marks.
// Reduced motion: cars park on the track and nothing moves.

const TRACK =
  "M -20 236 H 168 C 246 236 270 168 246 120 C 222 74 156 78 146 126 C 136 174 190 236 262 236 H 420";

function Car({ body, stripe, num }: { body: string; stripe: string; num: string }) {
  // Drawn around the origin, facing +x, so animateMotion can steer it.
  return (
    <g transform="translate(-26 -20)">
      <ellipse cx="26" cy="21" rx="24" ry="3.5" fill="#000" opacity="0.18" />
      <path d="M2 14 C2 9 6 7 11 7 L18 7 C21 2 25 0 31 0 L37 0 C42 0 45 3 47 7 L50 9 C52 10 53 12 53 14 L53 16 C53 17 52 18 51 18 L4 18 C3 18 2 17 2 16 Z" fill={body} />
      <path d="M20 7 C22 3.5 25 2 30 2 L35 2 C38 2 40 4 42 7 Z" fill="#CFEFFF" opacity="0.95" />
      <rect x="4" y="10" width="48" height="2.6" rx="1.3" fill={stripe} />
      <text x="13" y="16.6" fontSize="5.4" fontWeight="800" fill="#fff" fontFamily="Aptos, system-ui, sans-serif">{num}</text>
      {[13, 42].map((x) => (
        <g key={x}>
          <circle cx={x} cy="18" r="5.4" fill="#16181F" />
          <circle cx={x} cy="18" r="2.4" fill="#D8DCE6" />
        </g>
      ))}
    </g>
  );
}

function Sparkle({ x, y, s, d, c }: { x: number; y: number; s: number; d: number; c: string }) {
  return (
    <path
      className="toy-twinkle"
      style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}
      d={`M${x} ${y - s} C${x + s * 0.18} ${y - s * 0.18} ${x + s * 0.18} ${y - s * 0.18} ${x + s} ${y} C${x + s * 0.18} ${y + s * 0.18} ${x + s * 0.18} ${y + s * 0.18} ${x} ${y + s} C${x - s * 0.18} ${y + s * 0.18} ${x - s * 0.18} ${y + s * 0.18} ${x - s} ${y} C${x - s * 0.18} ${y - s * 0.18} ${x - s * 0.18} ${y - s * 0.18} ${x} ${y - s} Z`}
      fill={c}
    />
  );
}

export function ToyRace({ className = "", tall = false }: { className?: string; tall?: boolean }) {
  const top = tall ? -200 : 0;
  return (
    <div className={`toy-card relative overflow-hidden ${className}`}>
      <svg viewBox={`0 ${top} 400 ${300 - top}`} preserveAspectRatio="xMidYMid slice" className="block h-full w-full" role="img" aria-label="Animated illustration: two toy race cars loop an orange track beside a gold trophy">
        <defs>
          <radialGradient id="toy-bg" cx="70%" cy="20%" r="95%">
            <stop offset="0" stopColor="#1F2E4D" />
            <stop offset="0.6" stopColor="#111A2E" />
            <stop offset="1" stopColor="#070A12" />
          </radialGradient>
          <linearGradient id="toy-heart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3DDA6" />
            <stop offset="1" stopColor="#B8892F" />
          </linearGradient>
        </defs>
        <rect y={top} width="400" height={300 - top} fill="url(#toy-bg)" />
        {/* sunburst */}
        <g opacity="0.16" className="toy-spin" style={{ transformOrigin: tall ? "200px 40px" : "300px 70px" }}>
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={tall ? "M200 40 L190 -260 L210 -260 Z" : "M300 70 L292 -60 L308 -60 Z"} fill="#D7B06A" transform={tall ? `rotate(${i * 30} 200 40)` : `rotate(${i * 30} 300 70)`} />
          ))}
        </g>
        {/* glossy heart */}
        <g className="toy-bob" style={{ transformOrigin: "64px 70px" }} transform={tall ? "translate(70 -170) scale(1.6)" : undefined}>
          <path d="M44 40 H84 V52 C84 66 76 76 64 78 C52 76 44 66 44 52 Z" fill="url(#toy-heart)" />
          <path d="M44 46 C34 46 32 60 46 64 M84 46 C94 46 96 60 82 64" stroke="#D7B06A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="60" y="78" width="8" height="10" fill="#B8892F" />
          <rect x="50" y="88" width="28" height="7" rx="2" fill="#D7B06A" />
          <path d="M52 46 C53 56 56 62 60 66" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.7" />
        </g>
        <g transform={tall ? "translate(-40 -70) scale(1.22)" : undefined}>
        {/* track: shadow, body, lane dashes */}
        <path d={TRACK} fill="none" stroke="#B4410E" strokeWidth="20" strokeLinecap="round" opacity="0.35" transform="translate(0 6)" />
        <path d={TRACK} fill="none" stroke="#FF6A13" strokeWidth="18" strokeLinecap="round" />
        <path d={TRACK} fill="none" stroke="#FFC08A" strokeWidth="2" strokeDasharray="10 12" className="toy-lane" />
        {/* cars in motion */}
        <g className="toy-move">
          <g>
            <Car body="#D7B06A" stripe="#0E1A2B" num="07" />
            <animateMotion dur="3.4s" repeatCount="indefinite" rotate="auto" path={TRACK} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.35 1" />
          </g>
          <g>
            <Car body="#2563EB" stripe="#F3DDA6" num="24" />
            <animateMotion dur="3.4s" begin="-1.5s" repeatCount="indefinite" rotate="auto" path={TRACK} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.35 1" />
          </g>
        </g>
        {/* parked cars (reduced motion) */}
        <g className="toy-still">
          <g transform="translate(96 228)"><Car body="#D7B06A" stripe="#0E1A2B" num="07" /></g>
          <g transform="translate(330 228)"><Car body="#2563EB" stripe="#F3DDA6" num="24" /></g>
        </g>
        </g>
        <Sparkle x={330} y={150} s={11} d={0} c="#fff" />
        <Sparkle x={110} y={150} s={8} d={0.6} c="#D7B06A" />
        <Sparkle x={200} y={40} s={9} d={1.1} c="#F3DDA6" />
        <Sparkle x={366} y={46} s={6} d={1.7} c="#fff" />
        <Sparkle x={36} y={190} s={6} d={0.3} c="#7FA2FF" />
        {tall ? (
          <>
            <Sparkle x={300} y={-120} s={12} d={0.9} c="#F3DDA6" />
            <Sparkle x={60} y={-20} s={9} d={1.4} c="#fff" />
            <Sparkle x={250} y={-30} s={7} d={0.2} c="#D7B06A" />
            <Sparkle x={350} y={-170} s={6} d={1.9} c="#7FA2FF" />
            <Sparkle x={40} y={-150} s={6} d={0.7} c="#D7B06A" />
          </>
        ) : null}
      </svg>
      <span className={`absolute ${tall ? "left-3" : "right-3"} top-3 rounded-full border border-[#D7B06A]/60 bg-[#0E1A2B]/70 px-3 py-1 text-[0.7rem] font-bold text-[#F3DDA6] backdrop-blur-md`}>Original animation</span>
    </div>
  );
}

export function ToyTicker({ items }: { items: string[] }) {
  const row = (k: string) => (
    <div className="toy-ticker-row" key={k}>
      {items.map((t, i) => (
        <span key={t + k} className="flex items-center gap-6">
          <span>{t}</span>
          <span className={k === "a" || k === "b" ? "text-[#D7B06A]" : "text-[#0E1A2B]"}>✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="relative z-[1] -mt-6 mb-10 overflow-hidden py-6">
      <div className="toy-ticker relative z-[2] bg-[#0E1A2B] text-[#F3DDA6]">
        <div className="toy-ticker-track">{row("a")}{row("b")}</div>
      </div>
      <div className="toy-ticker toy-ticker--rev relative z-[1] -mt-1 bg-gradient-to-r from-[#B8892F] via-[#E6C77F] to-[#B8892F] text-[#0E1A2B]">
        <div className="toy-ticker-track">{row("c")}{row("d")}</div>
      </div>
    </div>
  );
}
