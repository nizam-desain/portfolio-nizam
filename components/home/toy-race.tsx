// Original toy-race animation: two die-cast style cars loop an orange track
// while pink sparkles twinkle. Pure SVG + SMIL/CSS, no images, no brand marks.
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

export function ToyRace({ className = "" }: { className?: string }) {
  return (
    <div className={`toy-card relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 400 300" className="block h-full w-full" role="img" aria-label="Animated illustration: two toy race cars loop an orange track among pink sparkles">
        <defs>
          <radialGradient id="toy-bg" cx="70%" cy="20%" r="95%">
            <stop offset="0" stopColor="#FFE3F1" />
            <stop offset="0.55" stopColor="#FFC2DF" />
            <stop offset="1" stopColor="#FFB38A" />
          </radialGradient>
          <linearGradient id="toy-heart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF8AC6" />
            <stop offset="1" stopColor="#FF2E88" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#toy-bg)" />
        {/* sunburst */}
        <g opacity="0.22" className="toy-spin" style={{ transformOrigin: "300px 70px" }}>
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M300 70 L292 -60 L308 -60 Z" fill="#fff" transform={`rotate(${i * 30} 300 70)`} />
          ))}
        </g>
        {/* glossy heart */}
        <g className="toy-bob" style={{ transformOrigin: "64px 70px" }}>
          <path d="M64 96 C30 72 34 44 52 44 C60 44 64 50 64 54 C64 50 68 44 76 44 C94 44 98 72 64 96 Z" fill="url(#toy-heart)" />
          <path d="M50 52 C54 49 58 50 59 53" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
        </g>
        {/* track: shadow, body, lane dashes */}
        <path d={TRACK} fill="none" stroke="#B4410E" strokeWidth="20" strokeLinecap="round" opacity="0.35" transform="translate(0 6)" />
        <path d={TRACK} fill="none" stroke="#FF6A13" strokeWidth="18" strokeLinecap="round" />
        <path d={TRACK} fill="none" stroke="#FFC08A" strokeWidth="2" strokeDasharray="10 12" className="toy-lane" />
        {/* cars in motion */}
        <g className="toy-move">
          <g>
            <Car body="#FF2E88" stripe="#FFFFFF" num="07" />
            <animateMotion dur="3.4s" repeatCount="indefinite" rotate="auto" path={TRACK} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.35 1" />
          </g>
          <g>
            <Car body="#2B59FF" stripe="#FFD43B" num="24" />
            <animateMotion dur="3.4s" begin="-1.5s" repeatCount="indefinite" rotate="auto" path={TRACK} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.35 1" />
          </g>
        </g>
        {/* parked cars (reduced motion) */}
        <g className="toy-still">
          <g transform="translate(96 228)"><Car body="#FF2E88" stripe="#FFFFFF" num="07" /></g>
          <g transform="translate(330 228)"><Car body="#2B59FF" stripe="#FFD43B" num="24" /></g>
        </g>
        <Sparkle x={330} y={150} s={11} d={0} c="#fff" />
        <Sparkle x={110} y={150} s={8} d={0.6} c="#FF2E88" />
        <Sparkle x={200} y={40} s={9} d={1.1} c="#FFD43B" />
        <Sparkle x={366} y={46} s={6} d={1.7} c="#fff" />
        <Sparkle x={36} y={190} s={6} d={0.3} c="#2B59FF" />
      </svg>
      <span className="absolute right-3 top-3 rounded-full bg-white/75 px-3 py-1 text-[0.7rem] font-bold text-[#20242C] backdrop-blur-md">Original animation</span>
    </div>
  );
}

export function ToyTicker({ items }: { items: string[] }) {
  const row = (k: string) => (
    <div className="toy-ticker-row" key={k}>
      {items.map((t, i) => (
        <span key={t + k} className="flex items-center gap-6">
          <span>{t}</span>
          <span className={["text-[#FFD43B]", "text-white", "text-[#2B59FF]", "text-[#FFD43B]"][i % 4]}>✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="relative z-[1] -mt-6 mb-10 overflow-hidden py-6">
      <div className="toy-ticker relative z-[2] bg-[#FF2E88] text-white">
        <div className="toy-ticker-track">{row("a")}{row("b")}</div>
      </div>
      <div className="toy-ticker toy-ticker--rev relative z-[1] -mt-1 bg-[#FF6A13] text-[#1a0f0a]">
        <div className="toy-ticker-track">{row("c")}{row("d")}</div>
      </div>
    </div>
  );
}
