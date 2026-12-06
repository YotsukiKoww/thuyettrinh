import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FlaskConical, Power, Check } from "lucide-react";
import { Header, Page, Pop } from "../ui";
import { useDeck } from "../ctx";
import { SERIES, fmtE, fmtV, idxOf } from "../../data";

/* ------------------------------------------------------------------ */
/*  12. DÃY THẾ ĐIỆN CỰC + SỨC ĐIỆN ĐỘNG                                */
/* ------------------------------------------------------------------ */

const PRESETS = [
  { label: "Pin khô: Zn – MnO₂", a: "Zn", b: "MnO₂" },
  { label: "Pin Daniell: Zn – Cu", a: "Zn", b: "Cu" },
  { label: "Pin bạc–oxit: Zn – Ag", a: "Zn", b: "Ag" },
  { label: "Pin Li–MnO₂", a: "Li", b: "MnO₂" },
];

export function SlideSeries() {
  const [picks, setPicks] = useState<[number, number]>([idxOf("Zn"), idxOf("MnO₂")]);
  const [sel, setSel] = useState(idxOf("Zn"));

  const click = (i: number) => {
    setSel(i);
    if (i === picks[0] || i === picks[1]) return;
    setPicks([picks[1], i]);
  };

  const { low, high, emf } = useMemo(() => {
    const [p, q] = picks;
    const lo = SERIES[p].e <= SERIES[q].e ? p : q;
    const hi = lo === p ? q : p;
    return { low: SERIES[lo], high: SERIES[hi], emf: SERIES[hi].e - SERIES[lo].e };
  }, [picks]);
  const lowIdx = SERIES.indexOf(low);
  const highIdx = SERIES.indexOf(high);
  const node = SERIES[sel];

  return (
    <Page>
      <Header
        tag="Phần II · Dãy thế điện cực chuẩn"
        accent="ion"
        title="Chọn hai cặp bất kỳ — máy sẽ tính E°pin"
        sub="Bấm vào hai cặp trên dãy: cặp có E° nhỏ hơn là cực âm, cặp lớn hơn là cực dương."
      />

      <Pop delay={0.12} className="panel mt-4 px-4 pb-3 pt-3">
        <div className="mb-1 flex items-center gap-3 px-2">
          <span className="tag text-[11px] text-ion">Tính khử giảm ←</span>
          <div className="h-[3px] flex-1 rounded-full bg-gradient-to-r from-ion/70 via-white/30 to-volt/70" />
          <span className="tag text-[11px] text-volt">→ Tính oxi hóa của dạng oxi hóa tăng</span>
        </div>
        <div className="flex">
          {SERIES.map((n, i) => {
            const isLow = i === lowIdx;
            const isHigh = i === highIdx;
            const long = n.sym.length > 2;
            const col = n.e < 0 ? "#6ee7f0" : n.e > 0 ? "#ffd60a" : "#f4f4f5";
            return (
              <button key={n.sym} onClick={() => click(i)} className="group relative flex flex-1 flex-col items-center pb-1 pt-7 outline-none">
                {(isLow || isHigh) && (
                  <motion.span layoutId={isLow ? "badge-low" : "badge-high"} className={`absolute top-0 flex h-6 w-6 items-center justify-center rounded-full font-mono text-[14px] font-black text-coal ${isLow ? "bg-ion" : "bg-volt"}`}>
                    {isLow ? "−" : "+"}
                  </motion.span>
                )}
                <span className="mb-1.5 font-mono text-[11px] text-white/50">{fmtE(n.e).replace("0,00", "0")}</span>
                <span
                  className={`flex h-[46px] w-[46px] items-center justify-center rounded-full border-2 font-bold transition-all ${long ? "text-[12.5px]" : "text-[17px]"} ${
                    sel === i ? "scale-115 ring-2 ring-white/70" : "group-hover:scale-110"
                  }`}
                  style={{
                    color: col,
                    borderColor: isLow || isHigh ? col : `${col}66`,
                    background: isLow || isHigh ? `${col}30` : `${col}10`,
                    boxShadow: isLow || isHigh ? `0 0 22px ${col}77` : undefined,
                  }}
                >
                  {n.sym}
                </span>
              </button>
            );
          })}
        </div>
      </Pop>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[500px_1fr] gap-5">
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="panel flex items-center gap-5 p-5">
            <div className="w-[130px] shrink-0 text-center">
              <div className={`font-black leading-none ${node.sym.length > 2 ? "text-[44px]" : "text-[64px]"}`} style={{ color: node.e < 0 ? "#6ee7f0" : node.e > 0 ? "#ffd60a" : "#fff" }}>
                {node.sym}
              </div>
              <div className="mt-1.5 font-mono text-[15px] text-white/65">{node.pair}</div>
              <div className="font-mono text-[22px] font-bold" style={{ color: node.e < 0 ? "#6ee7f0" : node.e > 0 ? "#ffd60a" : "#fff" }}>
                {fmtE(node.e)} V
              </div>
            </div>
            <div className="border-l border-white/12 pl-5">
              <p className="text-[16.5px] leading-snug text-white/80">{node.note}</p>
              <p className="mt-2.5 flex items-start gap-2 text-[15px] leading-snug text-volt">
                <FlaskConical size={17} className="mt-0.5 shrink-0" />
                {node.role}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <Pop delay={0.2} className="panel flex flex-col p-5">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setPicks([idxOf(p.a), idxOf(p.b)]);
                  setSel(idxOf(p.b));
                }}
                className="rounded-full border border-white/20 px-4 py-1.5 text-[14px] font-semibold text-white/75 transition hover:border-volt hover:text-volt"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-3 grid flex-1 grid-cols-[1fr_1fr_1.1fr] items-stretch gap-3">
            <div className="rounded-xl border border-ion/40 bg-ion/8 p-3.5">
              <div className="tag text-[10px] text-ion">Cực âm (anode) · oxi hóa</div>
              <div className="mt-1 font-mono text-[22px] font-black text-ion">{low.pair}</div>
              <div className="font-mono text-[15px] text-white/65">E = {fmtE(low.e)} V</div>
            </div>
            <div className="rounded-xl border border-volt/40 bg-volt/8 p-3.5">
              <div className="tag text-[10px] text-volt">Cực dương (cathode) · khử</div>
              <div className="mt-1 font-mono text-[22px] font-black text-volt">{high.pair}</div>
              <div className="font-mono text-[15px] text-white/65">E = {fmtE(high.e)} V</div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-white/20 bg-coal/60 p-3.5 text-center">
              <div className="tag text-[10px] normal-case text-white/55">E°pin = E(+) − E(−)</div>
              <motion.div key={emf.toFixed(2)} initial={{ scale: 0.8, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className="font-mono text-[40px] font-black leading-tight text-volt">
                {fmtV(emf)} V
              </motion.div>
              <div className="font-mono text-[12.5px] text-white/55">
                {fmtE(high.e)} − ({fmtE(low.e)})
              </div>
            </div>
          </div>
        </Pop>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  13. PIN GALVANI Zn–Cu                                               */
/* ------------------------------------------------------------------ */

type HL = "anode" | "cathode" | "emf" | null;

function Daniell({ on, hl }: { on: boolean; hl: HL }) {
  const path = "M172,106 L172,50 L380,50 L588,50 L588,106";
  const glowA = hl === "anode" ? "drop-shadow(0 0 16px rgba(110,231,240,0.9))" : undefined;
  const glowC = hl === "cathode" ? "drop-shadow(0 0 16px rgba(255,214,10,0.9))" : undefined;
  const glowE = hl === "emf" ? "drop-shadow(0 0 14px rgba(255,214,10,0.9))" : undefined;
  return (
    <svg viewBox="0 0 760 440" className="h-full w-full select-none">
      <defs>
        <linearGradient id="gvZn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c848e" />
          <stop offset="0.5" stopColor="#c6ccd4" />
          <stop offset="1" stopColor="#7c848e" />
        </linearGradient>
        <linearGradient id="gvCu" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a4a1e" />
          <stop offset="0.5" stopColor="#e2905a" />
          <stop offset="1" stopColor="#8a4a1e" />
        </linearGradient>
      </defs>

      <path d="M84 156 L84 352 Q84 376 108 376 L248 376 Q272 376 272 352 L272 156" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="4" strokeLinecap="round" />
      <path d="M488 156 L488 352 Q488 376 512 376 L652 376 Q676 376 676 352 L676 156" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="4" strokeLinecap="round" />
      <rect x="86" y="206" width="184" height="168" rx="6" fill="#fff" opacity={on ? 0.06 : 0.03} />
      <rect x="490" y="206" width="184" height="168" rx="6" fill="#38bdf8" opacity={on ? 0.2 : 0.09} />
      <text x="196" y="300" fontSize="14" fontFamily="IBM Plex Mono, monospace" fill="#fff" opacity="0.7">dd ZnSO₄</text>
      <text x="566" y="300" textAnchor="end" fontSize="14" fontFamily="IBM Plex Mono, monospace" fill="#7dd3fc">dd CuSO₄</text>

      <g style={{ filter: glowA, transition: "filter .3s" }}>
        <rect x="156" y="108" width="34" height="250" rx="4" fill="url(#gvZn)" stroke={hl === "anode" ? "#6ee7f0" : "#5a6068"} strokeWidth={hl === "anode" ? 4 : 2} />
        <text x="173" y="338" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0a0a0c" opacity="0.75" fontFamily="Be Vietnam Pro, sans-serif">Zn</text>
      </g>
      <g style={{ filter: glowC, transition: "filter .3s" }}>
        <rect x="572" y="108" width="34" height="250" rx="4" fill="url(#gvCu)" stroke={hl === "cathode" ? "#ffd60a" : "#6b3416"} strokeWidth={hl === "cathode" ? 4 : 2} />
        <text x="589" y="338" textAnchor="middle" fontSize="19" fontWeight="900" fill="#0a0a0c" opacity="0.75" fontFamily="Be Vietnam Pro, sans-serif">Cu</text>
      </g>

      <rect x="116" y="238" width="114" height="28" rx="14" fill="rgba(110,231,240,0.14)" stroke="rgba(110,231,240,0.6)" />
      <text x="173" y="257" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#6ee7f0">CỰC ÂM (−)</text>
      <rect x="532" y="238" width="114" height="28" rx="14" fill="rgba(255,214,10,0.14)" stroke="rgba(255,214,10,0.6)" />
      <text x="589" y="257" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#ffd60a">CỰC DƯƠNG (+)</text>

      <g style={{ filter: glowE, transition: "filter .3s" }}>
        <path d={path} fill="none" stroke={on ? "#6ee7f0" : "#475569"} strokeWidth="4" strokeLinecap="round" strokeDasharray={on ? "10 14" : undefined} className={on ? "animate-dashflow" : ""} />
        <circle cx="380" cy="50" r="38" fill="#111114" stroke={on ? "#ffd60a" : "#3f3f46"} strokeWidth="4" />
        <text x="380" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={on ? "#ffd60a" : "#52525b"}>{on ? "1,10 V" : "0 V"}</text>
        <text x="380" y="66" textAnchor="middle" fontSize="26" fontWeight="900" fontFamily="IBM Plex Mono, monospace" fill={on ? "#ffd60a" : "#52525b"}>V</text>
      </g>

      {on &&
        [0, 1.3, 2.6].map((d) => (
          <circle key={d} r="6" fill="#6ee7f0" opacity="0" className="glow-ion">
            <set attributeName="opacity" to="1" begin={`${d}s`} />
            <animateMotion dur="4s" begin={`${d}s`} repeatCount="indefinite" path={path} />
          </circle>
        ))}
      {on && <text x="262" y="38" fontSize="15" fontWeight="700" fill="#6ee7f0" fontFamily="IBM Plex Mono, monospace">e⁻ →</text>}

      <path d="M272 250 C 272 118 488 118 488 250" fill="none" stroke="#e8c98a" strokeWidth="32" strokeLinecap="round" opacity="0.92" />
      <path d="M272 250 C 272 118 488 118 488 250" fill="none" stroke="#b98a3a" strokeWidth="32" strokeLinecap="round" strokeDasharray="4 20" opacity="0.6" className={on ? "animate-dashflow-slow" : ""} />
      <text x="380" y="128" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#5c400c">Cầu muối</text>

      {on && (
        <>
          <circle r="6.5" fill="#ffd60a"><animateMotion dur="5s" repeatCount="indefinite" path="M290 232 C 320 150 440 150 470 232" /></circle>
          <circle r="6.5" fill="#6ee7f0" opacity="0">
            <set attributeName="opacity" to="1" begin="2.5s" />
            <animateMotion dur="5s" begin="2.5s" repeatCount="indefinite" path="M470 232 C 440 150 320 150 290 232" />
          </circle>
        </>
      )}

      <text x="178" y="408" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={hl === "anode" ? "#6ee7f0" : "#ffffffaa"}>Zn → Zn²⁺ + 2e⁻</text>
      <text x="582" y="408" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill={hl === "cathode" ? "#ffd60a" : "#ffffffaa"}>Cu²⁺ + 2e⁻ → Cu</text>
      <text x="178" y="430" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#ffffff66">sự oxi hóa</text>
      <text x="582" y="430" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fill="#ffffff66">sự khử</text>
    </svg>
  );
}

const RULES: { id: Exclude<HL, null>; n: number; title: string; body: string; col: string }[] = [
  { id: "anode", n: 1, title: "E° nhỏ hơn → cực ÂM (anode)", body: "Zn (−0,76 V) nhường electron: xảy ra sự oxi hóa.", col: "#6ee7f0" },
  { id: "cathode", n: 2, title: "E° lớn hơn → cực DƯƠNG (cathode)", body: "Cu²⁺ (+0,34 V) nhận electron: xảy ra sự khử.", col: "#ffd60a" },
  { id: "emf", n: 3, title: "E°pin = E°(+) − E°(−)", body: "= 0,34 − (−0,76) = 1,10 V. Electron đi từ (−) sang (+) ở mạch ngoài.", col: "#ffd60a" },
];

export function SlideGalvani() {
  const { step, setStep } = useDeck();
  const [on, setOn] = useState(true);
  const [hover, setHover] = useState<HL>(null);
  const hl: HL = hover ?? (step === 0 ? null : RULES[step - 1].id);

  return (
    <Page>
      <Header tag="Phần II · Pin Galvani" accent="ion" title="Pin Galvani Zn–Cu và 3 quy tắc vàng" />

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-[1fr_410px] grid-rows-[minmax(0,1fr)] gap-6">
        <Pop delay={0.1} className="panel relative flex min-h-0 flex-col p-4">
          <div className="mb-1 flex items-center justify-between">
            <span className="font-mono text-[16px] font-semibold text-white/70">Zn | Zn²⁺ ‖ Cu²⁺ | Cu</span>
            <button
              onClick={() => setOn(!on)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-[15px] font-bold transition ${on ? "bg-volt text-coal shadow-[0_0_24px_rgba(255,214,10,0.35)]" : "border border-white/25 text-white/75 hover:border-volt/60"}`}
            >
              <Power size={15} strokeWidth={2.6} />
              {on ? "Đóng mạch" : "Ngắt mạch"}
            </button>
          </div>
          <div className="min-h-0 flex-1">
            <Daniell on={on} hl={hl} />
          </div>
        </Pop>

        <div className="flex flex-col gap-3">
          {RULES.map((r, i) => {
            const active = hl === r.id;
            return (
              <motion.button
                key={r.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                onClick={() => setStep(i + 1)}
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                className="flex flex-1 items-start gap-4 rounded-2xl border-2 p-4 text-left transition"
                style={{ borderColor: active ? r.col : "rgba(255,255,255,0.1)", background: active ? `${r.col}14` : "rgba(255,255,255,0.03)" }}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-[20px] font-black" style={{ background: active ? r.col : "rgba(255,255,255,0.1)", color: active ? "#0a0a0c" : "#ffffffaa" }}>
                  {r.n}
                </span>
                <div>
                  <div className="text-[19px] font-extrabold leading-snug" style={{ color: active ? r.col : "#fff" }}>{r.title}</div>
                  <div className="mt-1 text-[16px] leading-snug text-white/70">{r.body}</div>
                </div>
              </motion.button>
            );
          })}

          <div className="flex items-center gap-3 rounded-2xl border border-volt/40 bg-volt/10 px-4 py-3.5 text-[16.5px] font-semibold leading-snug text-volt">
            <Check size={22} className="shrink-0" strokeWidth={3} />
            Pin khô cũng chạy đúng theo 3 quy tắc này!
          </div>
        </div>
      </div>
    </Page>
  );
}
