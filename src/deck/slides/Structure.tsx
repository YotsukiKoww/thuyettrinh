import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb, MousePointerClick, Play, Pause } from "lucide-react";
import { Header, Page, Pop } from "../ui";
import { useAutoplay, useDeck } from "../ctx";
import { DRYCELL_PARTS, PIN_TYPES } from "../../data";

/* ------------------------------------------------------------------ */
/*  6. CẤU TẠO                                                          */
/* ------------------------------------------------------------------ */

const HOTSPOTS = [
  { id: "zinc", x: 424, y: 560, lx: 350 },
  { id: "paste", x: 36, y: 420, lx: 134 },
  { id: "mno2", x: 424, y: 300, lx: 290 },
  { id: "rod", x: 36, y: 170, lx: 218 },
  { id: "cap", x: 424, y: 62, lx: 292 },
];

function CrossSection({
  shown,
  onPick,
  onHover,
}: {
  shown: string | null;
  onPick: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const hot = (id: string) => shown === id;
  const glow = (id: string, base: string, w = 1.5) => ({
    stroke: hot(id) ? "#ffd60a" : base,
    strokeWidth: hot(id) ? 3.5 : w,
    style: hot(id) ? { filter: "drop-shadow(0 0 14px rgba(255,214,10,0.6))" } : undefined,
  });
  const hov = (id: string) => ({
    onMouseEnter: () => onHover(id),
    onMouseLeave: () => onHover(null),
    onClick: () => onPick(id),
    style: { cursor: "pointer" },
  });

  return (
    <svg viewBox="0 0 460 660" className="h-full w-auto select-none">
      <defs>
        <linearGradient id="csBrass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5f14" />
          <stop offset="0.5" stopColor="#ecc24a" />
          <stop offset="1" stopColor="#8a5f14" />
        </linearGradient>
        <linearGradient id="csSteel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4b5563" />
          <stop offset="0.5" stopColor="#9ca3af" />
          <stop offset="1" stopColor="#4b5563" />
        </linearGradient>
        <linearGradient id="csZinc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c848e" />
          <stop offset="0.5" stopColor="#c6ccd4" />
          <stop offset="1" stopColor="#7c848e" />
        </linearGradient>
        <linearGradient id="csPaste" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe8d6" />
          <stop offset="1" stopColor="#ddd3b8" />
        </linearGradient>
        <linearGradient id="csMno2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#241d16" />
          <stop offset="0.5" stopColor="#4a3b2c" />
          <stop offset="1" stopColor="#241d16" />
        </linearGradient>
        <linearGradient id="csRod" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#101013" />
          <stop offset="0.5" stopColor="#3a3a42" />
          <stop offset="1" stopColor="#101013" />
        </linearGradient>
      </defs>

      <text x="292" y="30" fontSize="26" fontWeight="900" fill="#ffd60a" fontFamily="IBM Plex Mono, monospace">+</text>
      <text x="230" y="652" textAnchor="middle" fontSize="30" fontWeight="900" fill="#6ee7f0" fontFamily="IBM Plex Mono, monospace">−</text>

      <g {...hov("zinc")}>
        <rect x="98" y="70" width="264" height="540" rx="16" fill="url(#csZinc)" className="zone" {...glow("zinc", "#5a6068")} />
      </g>
      <g {...hov("paste")}>
        <rect x="124" y="80" width="212" height="520" rx="10" fill="url(#csPaste)" className="zone" {...glow("paste", "#c9bfa3", 1)} />
      </g>
      <g {...hov("mno2")}>
        <rect x="152" y="90" width="156" height="500" rx="8" fill="url(#csMno2)" className="zone" {...glow("mno2", "#1c1712", 1)} />
        {[
          [175, 130], [205, 175], [240, 140], [275, 200], [190, 240], [255, 290], [170, 330], [220, 380],
          [285, 360], [200, 440], [165, 500], [250, 470], [290, 520], [230, 540], [185, 580], [275, 100],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.2" fill="#171310" opacity="0.7" pointerEvents="none" />
        ))}
      </g>
      <g {...hov("rod")}>
        <rect x="208" y="96" width="44" height="488" rx="6" fill="url(#csRod)" className="zone" {...glow("rod", "#3f3f46")} />
        <rect x="216" y="104" width="10" height="470" rx="5" fill="#fff" opacity="0.08" pointerEvents="none" />
      </g>
      <g {...hov("cap")}>
        <rect x="158" y="54" width="144" height="16" rx="6" fill="#b45309" className="zone" {...glow("cap", "#7c3a0b")} />
        <rect x="178" y="30" width="104" height="24" rx="7" fill="url(#csSteel)" className="zone" {...glow("cap", "#374151")} />
        <rect x="196" y="8" width="68" height="24" rx="9" fill="url(#csBrass)" className="zone" {...glow("cap", "#5c400c")} />
      </g>

      {HOTSPOTS.map((h) => {
        const p = DRYCELL_PARTS.find((x) => x.id === h.id)!;
        const on = shown === h.id;
        const left = h.x < 230;
        return (
          <g key={h.id} onMouseEnter={() => onHover(h.id)} onMouseLeave={() => onHover(null)} onClick={() => onPick(h.id)} style={{ cursor: "pointer" }}>
            <line x1={left ? h.x + 22 : h.x - 22} y1={h.y} x2={h.lx} y2={h.y} stroke={on ? "#ffd60a" : "rgba(255,255,255,0.38)"} strokeWidth="2" strokeDasharray="4 6" className="zone" />
            <circle cx={h.x} cy={h.y} r="22" fill={on ? "#ffd60a" : "#111114"} stroke={on ? "#ffd60a" : "rgba(255,255,255,0.35)"} strokeWidth="2.5" className="zone" style={on ? { filter: "drop-shadow(0 0 12px rgba(255,214,10,0.7))" } : undefined} />
            <text x={h.x} y={h.y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={on ? "#0a0a0c" : "#ffffffcc"} fontFamily="IBM Plex Mono, monospace">
              {p.num}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function SlideStructure() {
  const { step, setStep } = useDeck();
  const { playing, toggle } = useAutoplay(DRYCELL_PARTS.length, 2800);
  const [hov, setHov] = useState<string | null>(null);

  const activeId = step === 0 ? null : DRYCELL_PARTS[step - 1].id;
  const shownId = hov ?? activeId;
  const part = DRYCELL_PARTS.find((p) => p.id === shownId) ?? null;

  const pick = (id: string) => setStep(DRYCELL_PARTS.findIndex((p) => p.id === id) + 1);

  return (
    <Page>
      <div className="flex items-start justify-between">
        <Header tag="Phần I · Cấu tạo" title="Giải phẫu pin khô — 5 lớp lồng nhau" />
        <button
          onClick={toggle}
          className={`mt-2 flex items-center gap-2 rounded-full px-5 py-2.5 text-[16px] font-bold transition ${
            playing ? "bg-volt text-coal" : "border border-white/25 text-white/80 hover:border-volt/60 hover:text-volt"
          }`}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Dừng" : "Tự giới thiệu"}
        </button>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[400px_1fr] gap-7">
        <Pop delay={0.1} className="panel relative flex items-center justify-center overflow-hidden px-4 py-3">
          <div className="bg-grid-fine absolute inset-0 opacity-50" />
          <div className="relative h-full">
            <CrossSection shown={shownId} onPick={pick} onHover={setHov} />
          </div>
        </Pop>

        <div className="flex min-h-0 flex-col gap-4">
          <div className="flex gap-2">
            {DRYCELL_PARTS.map((p, i) => {
              const on = shownId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setStep(i + 1)}
                  onMouseEnter={() => setHov(p.id)}
                  onMouseLeave={() => setHov(null)}
                  className={`flex flex-1 items-center gap-2.5 rounded-xl border-2 px-3 py-2.5 text-left transition ${
                    on ? "border-volt bg-volt/12" : "border-white/10 bg-white/4 hover:border-white/30"
                  }`}
                >
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-mono text-[14px] font-bold ${on ? "bg-volt text-coal" : "bg-white/10 text-white/70"}`}>{p.num}</span>
                  <span className={`text-[14px] font-bold leading-tight ${on ? "text-volt" : "text-white/75"}`}>{p.short}</span>
                </button>
              );
            })}
          </div>

          <div className="panel relative min-h-0 flex-1 overflow-hidden p-6">
            <AnimatePresence mode="wait">
              {part ? (
                <motion.div key={part.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.28 }} className="flex h-full flex-col">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-mono text-[26px] font-black" style={{ background: `${part.color}26`, color: part.color, border: `2px solid ${part.color}66` }}>
                      {part.num}
                    </span>
                    <div>
                      <div className="tag text-[12px]" style={{ color: part.color }}>{part.tag}</div>
                      <h3 className="text-[28px] font-extrabold leading-tight">{part.label}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-[19px] leading-[1.55] text-white/85">{part.desc}</p>
                  {part.eq && (
                    <div className="mt-4 rounded-xl border border-volt/35 bg-volt/8 px-5 py-3.5 font-mono text-[18px] font-semibold text-volt">{part.eq}</div>
                  )}
                  <div className="mt-auto flex items-start gap-3 rounded-xl border border-ion/30 bg-ion/8 p-4">
                    <Lightbulb size={22} className="mt-0.5 shrink-0 text-ion" />
                    <div>
                      <div className="tag text-[11px] text-ion">Liên hệ thế điện cực</div>
                      <div className="mt-1 text-[16.5px] leading-snug text-white/85">{part.why}</div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full flex-col justify-center">
                  <MousePointerClick size={34} className="text-volt" />
                  <h3 className="mt-3 text-[28px] font-extrabold leading-tight">Một chiếc pin = hai điện cực + chất điện li</h3>
                  <p className="mt-3 text-[19px] leading-relaxed text-white/75">
                    Rê chuột hoặc bấm vào các <b className="text-volt">số trên hình</b> để khám phá từng lớp — hoặc nhấn{" "}
                    <b className="text-volt">→</b> để đi lần lượt. Hãy chú ý hai điện cực:{" "}
                    <b className="text-ion">vỏ kẽm (−)</b> và <b className="text-volt">than chì + MnO₂ (+)</b>.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  7. CÁC LOẠI PIN KHÔ                                                 */
/* ------------------------------------------------------------------ */

type PinType = (typeof PIN_TYPES)[number];

function isLight(hex: string) {
  const c = parseInt(hex.slice(1), 16);
  const r = (c >> 16) & 255;
  const g = (c >> 8) & 255;
  const b = c & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

function TypeArt({ t }: { t: PinType }) {
  const dark = isLight(t.band);
  if (t.shape === "coin") {
    return (
      <svg viewBox="0 0 220 200" className="h-[250px] w-auto">
        <ellipse cx="110" cy="150" rx="86" ry="18" fill="rgba(0,0,0,0.4)" />
        <rect x="24" y="72" width="172" height="74" rx="26" fill={t.color} stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" />
        <rect x="24" y="72" width="172" height="26" rx="13" fill="rgba(255,255,255,0.18)" />
        <rect x="56" y="58" width="108" height="20" rx="10" fill={t.band} opacity="0.95" />
        <text x="110" y="124" textAnchor="middle" fontSize="26" fontWeight="800" fill={t.shape === "coin" && isLight(t.color) ? "#111" : "#fff"} fontFamily="IBM Plex Mono, monospace">
          {t.v}
        </text>
        <text x="110" y="52" textAnchor="middle" fontSize="20" fontWeight="900" fill="#ffffffcc" fontFamily="IBM Plex Mono, monospace">+</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 230" className="h-[300px] w-auto">
      <rect x="54" y="8" width="32" height="16" rx="6" fill="#9ca3af" />
      <rect x="26" y="24" width="88" height="190" rx="16" fill={t.color} stroke="rgba(255,255,255,0.22)" strokeWidth="2.5" />
      <rect x="26" y="70" width="88" height="76" fill={t.band} />
      <text x="70" y="117" textAnchor="middle" fontSize="24" fontWeight="800" fill={dark ? "#0d0d10" : "#fff"} fontFamily="IBM Plex Mono, monospace">
        {t.v}
      </text>
      <text x="70" y="44" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffffaa" fontFamily="IBM Plex Mono, monospace">+</text>
      <text x="70" y="204" textAnchor="middle" fontSize="18" fontWeight="900" fill="#ffffffaa" fontFamily="IBM Plex Mono, monospace">−</text>
    </svg>
  );
}

export function SlideTypes() {
  const { step, setStep } = useDeck();
  const t = PIN_TYPES[step];

  return (
    <Page>
      <Header tag="Phần I · Gia đình pin khô" title="Cùng nguyên lý, khác vật liệu" sub="Cực âm luôn là kim loại có thế điện cực rất âm; khác nhau ở cực dương và chất điện li." />

      <div className="mt-5 flex gap-2.5">
        {PIN_TYPES.map((p, i) => (
          <button
            key={p.id}
            onClick={() => setStep(i)}
            className={`rounded-full px-5 py-2.5 text-[16px] font-bold transition ${
              i === step ? "bg-volt text-coal shadow-[0_0_26px_rgba(255,214,10,0.35)]" : "border border-white/20 text-white/75 hover:border-white/50"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-4 min-h-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div key={t.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="grid h-full grid-cols-[330px_1fr] gap-6">
            <div className="panel relative flex flex-col items-center justify-center overflow-hidden">
              <div className="bg-grid-fine absolute inset-0 opacity-40" />
              <div className="relative">
                <TypeArt t={t} />
              </div>
              <div className="relative mt-2 text-center">
                <div className="text-[22px] font-extrabold">{t.alias}</div>
                <div className="font-mono text-[34px] font-black text-volt">{t.v}</div>
              </div>
            </div>

            <div className="flex min-h-0 flex-col gap-3.5">
              <div className="rounded-xl border border-volt/35 bg-volt/8 px-5 py-3.5">
                <div className="tag text-[11px] text-volt/80">Phản ứng tổng cộng</div>
                <div className="mt-1 font-mono text-[19px] font-semibold text-volt">{t.eq}</div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: "Cực âm (−)", v: t.anode, c: "text-ion" },
                  { k: "Cực dương (+)", v: t.cathode, c: "text-volt" },
                  { k: "Chất điện li", v: t.electrolyte, c: "text-white" },
                ].map((r) => (
                  <div key={r.k} className="panel p-4">
                    <div className="tag text-[10px] text-white/50">{r.k}</div>
                    <div className={`mt-1 text-[17px] font-bold leading-snug ${r.c}`}>{r.v}</div>
                  </div>
                ))}
              </div>

              <div className="panel grid grid-cols-2 gap-x-8 gap-y-3.5 p-5">
                {Object.entries(t.stats).map(([k, v]) => (
                  <div key={k}>
                    <div className="mb-1.5 flex justify-between text-[15px]">
                      <span className="font-semibold text-white/75">{k}</span>
                      <span className="font-mono text-white/45">{v}/5</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10">
                      <motion.div className="h-full rounded-full bg-gradient-to-r from-volt-deep to-volt" initial={{ width: 0 }} animate={{ width: `${(v / 5) * 100}%` }} transition={{ duration: 0.7, delay: 0.1 }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="tag text-[11px] text-white/50">Dùng cho</span>
                {t.uses.map((u) => (
                  <span key={u} className="rounded-full bg-white/8 px-4 py-1.5 text-[15px] text-white/80">
                    {u}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Page>
  );
}
