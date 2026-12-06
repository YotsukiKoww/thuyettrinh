/** Pin AA vẽ bằng SVG (dùng ở slide mở đầu). */
export default function BatteryArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -24 340 640" className={`glow-volt overflow-visible ${className}`}>
      <defs>
        <linearGradient id="baBrass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5f14" />
          <stop offset="0.5" stopColor="#ecc24a" />
          <stop offset="1" stopColor="#8a5f14" />
        </linearGradient>
        <linearGradient id="baBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#131316" />
          <stop offset="0.5" stopColor="#25252b" />
          <stop offset="1" stopColor="#0d0d10" />
        </linearGradient>
        <linearGradient id="baBand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe566" />
          <stop offset="0.5" stopColor="#ffd60a" />
          <stop offset="1" stopColor="#e0a900" />
        </linearGradient>
        <linearGradient id="baZinc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c848e" />
          <stop offset="0.5" stopColor="#c6ccd4" />
          <stop offset="1" stopColor="#7c848e" />
        </linearGradient>
        <clipPath id="baClip">
          <rect x="70" y="50" width="200" height="470" rx="26" />
        </clipPath>
      </defs>

      {/* hồ quang */}
      <g stroke="#ffd60a" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="8 4" className="animate-dashflow-slow">
        <path d="M170 18 L136 4 M170 18 L108 14 M170 18 L206 0 M170 18 L228 14" opacity="0.9" />
        <path d="M170 16 Q148 -4 120 10 M170 16 Q194 -4 236 10" opacity="0.6" />
      </g>
      <circle cx="136" cy="4" r="4" fill="#ffd60a" className="animate-spark" />
      <circle cx="206" cy="0" r="3" fill="#ffd60a" className="animate-spark" style={{ animationDelay: "0.7s" }} />
      <circle cx="108" cy="14" r="3.5" fill="#6ee7f0" className="animate-spark" style={{ animationDelay: "1.1s" }} />

      <rect x="138" y="16" width="64" height="30" rx="10" fill="url(#baBrass)" stroke="#5c400c" strokeWidth="1.5" />
      <text x="170" y="74" textAnchor="middle" fontSize="28" fontWeight="900" fill="#ffd60a" fontFamily="IBM Plex Mono, monospace">+</text>
      <rect x="124" y="46" width="92" height="10" rx="4" fill="#34343b" />

      <g clipPath="url(#baClip)">
        <rect x="70" y="50" width="200" height="470" fill="url(#baBody)" />
        <rect x="70" y="150" width="200" height="185" fill="url(#baBand)" />
        <text x="170" y="246" textAnchor="middle" fontSize="58" fontWeight="900" fill="#0d0d10" fontFamily="Be Vietnam Pro, sans-serif" letterSpacing="2">AA</text>
        <text x="170" y="290" textAnchor="middle" fontSize="30" fontWeight="700" fill="#3a2f05" fontFamily="IBM Plex Mono, monospace">1,5 V</text>
        <text x="170" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4a3b06" letterSpacing="3.5" fontFamily="IBM Plex Mono, monospace">ZINC – CARBON</text>
        <text x="170" y="318" textAnchor="middle" fontSize="10" fontWeight="600" fill="#5a4806" letterSpacing="4" fontFamily="IBM Plex Mono, monospace">PIN KHÔ · LECLANCHÉ</text>
      </g>
      <rect x="70" y="50" width="200" height="470" rx="26" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

      <rect x="96" y="516" width="148" height="16" rx="7" fill="url(#baZinc)" stroke="#5a6068" strokeWidth="1.5" />
      <text x="170" y="568" textAnchor="middle" fontSize="28" fontWeight="900" fill="#aab2bd" fontFamily="IBM Plex Mono, monospace">−</text>
    </svg>
  );
}
