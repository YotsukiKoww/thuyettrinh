import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Atom, Zap, Lightbulb, BatteryFull, BatteryCharging, Fuel, Star, Check, X, RefreshCcw, ChevronRight } from "lucide-react";
import { Header, Page, Pill, Pop } from "../ui";
import { useDeck } from "../ctx";
import { fmtE } from "../../data";

/* ------------------------------------------------------------------ */
/*  8. NGĂN CÁCH PHẦN II                                                */
/* ------------------------------------------------------------------ */

export function SlideDivider() {
  const { goTo } = useDeck();
  const chain = [
    { id: "nguon-dien", t: "Nguồn điện hóa học" },
    { id: "the-dien-cuc", t: "Thế điện cực" },
    { id: "day-dien-hoa", t: "Dãy điện hóa" },
    { id: "giai-thich", t: "Pin khô" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden bg-volt text-coal">
      <div className="absolute -right-24 -top-24 opacity-[0.12]">
        <Zap size={640} strokeWidth={1} className="fill-coal" />
      </div>
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(0,0,0,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="relative flex h-full flex-col justify-center px-20">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex items-center gap-5">
          <span className="text-stroke-dark font-mono text-[120px] font-black leading-none">II</span>
          <span className="tag rounded-full border-2 border-coal px-5 py-2 text-[15px] font-bold">Phần II</span>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="mt-4 max-w-[900px] text-[78px] font-black leading-[0.98] tracking-tight">
          Vì sao pin khô cho ra 1,5 V?
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-5 max-w-[760px] text-[26px] font-semibold leading-snug text-coal/80">
          Giải thích bằng bài <b>“Thế điện cực và nguồn điện hóa học”</b> — Hóa học 12.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="mt-10 flex flex-wrap items-center gap-3">
          {chain.map((c, i) => (
            <div key={c.id} className="flex items-center gap-3">
              <button onClick={() => goTo(c.id)} className="rounded-full border-2 border-coal bg-coal px-6 py-3 text-[19px] font-bold text-volt transition hover:-translate-y-1 hover:bg-transparent hover:text-coal">
                {i + 1}. {c.t}
              </button>
              {i < chain.length - 1 && <ArrowRight size={26} strokeWidth={3} />}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  9. NGUỒN ĐIỆN HÓA HỌC                                               */
/* ------------------------------------------------------------------ */

const SOURCES = [
  {
    id: "pin",
    Icon: BatteryFull,
    name: "Pin (nguồn sơ cấp)",
    def: "Phản ứng oxi hóa – khử xảy ra theo một chiều. Khi chất phản ứng hết thì bỏ đi.",
    ex: ["Pin khô Leclanché", "Pin kiềm", "Pin nút áo"],
    kind: "no" as const,
    result: "Không sạc được: phản ứng một chiều. Cố sạc sẽ nóng, rò rỉ, thậm chí nổ.",
    star: true,
  },
  {
    id: "acquy",
    Icon: BatteryCharging,
    name: "Ắc quy (nguồn thứ cấp)",
    def: "Phản ứng thuận nghịch: khi sạc, dòng điện từ ngoài làm phản ứng xảy ra theo chiều ngược lại.",
    ex: ["Ắc quy chì", "Pin Li-ion", "Pin Ni–MH"],
    kind: "yes" as const,
    result: "Sạc được: Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O — chiều ngược lại xảy ra khi sạc.",
    star: false,
  },
  {
    id: "nhienlieu",
    Icon: Fuel,
    name: "Pin nhiên liệu",
    def: "Chất phản ứng (H₂, O₂) được cấp liên tục từ bên ngoài nên điện được tạo ra liên tục.",
    ex: ["Pin H₂ – O₂", "Xe chạy hydrogen"],
    kind: "feed" as const,
    result: "Không cần sạc: nạp thêm nhiên liệu là chạy tiếp. 2H₂ + O₂ → 2H₂O (sản phẩm chỉ là nước).",
    star: false,
  },
];

function SourceDetail({ s }: { s: (typeof SOURCES)[number] }) {
  const [tried, setTried] = useState(false);
  const tone = s.kind === "no" ? "rose" : s.kind === "yes" ? "emerald" : "ion";
  const toneCls = { rose: "border-rose-400/50 bg-rose-400/10 text-rose-200", emerald: "border-emerald-400/50 bg-emerald-400/10 text-emerald-200", ion: "border-ion/50 bg-ion/10 text-ion" }[tone];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-volt/15 text-volt">
          <s.Icon size={30} />
        </span>
        <h3 className="text-[30px] font-extrabold">{s.name}</h3>
      </div>
      <p className="mt-4 text-[21px] leading-relaxed text-white/85">{s.def}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <span className="tag text-[11px] text-white/50">Ví dụ</span>
        {s.ex.map((e) => (
          <span key={e} className="rounded-full bg-white/8 px-4 py-1.5 text-[16px] text-white/85">
            {e}
          </span>
        ))}
      </div>

      <div className="mt-auto">
        {!tried ? (
          <button onClick={() => setTried(true)} className="flex items-center gap-2.5 rounded-full bg-volt px-6 py-3.5 text-[18px] font-bold text-coal shadow-[0_0_28px_rgba(255,214,10,0.35)] transition hover:bg-volt-soft">
            <Zap size={18} strokeWidth={2.6} /> Thử sạc nguồn này
          </button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`flex items-start gap-3.5 rounded-2xl border-2 p-5 text-[19px] font-semibold leading-snug ${toneCls}`}>
            {s.kind === "no" ? <X size={28} className="shrink-0" /> : s.kind === "yes" ? <Check size={28} className="shrink-0" /> : <RefreshCcw size={26} className="shrink-0" />}
            {s.result}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export function SlideSources() {
  const { step, setStep } = useDeck();
  const s = SOURCES[step];
  return (
    <Page>
      <Header
        tag="Phần II · Nguồn điện hóa học"
        accent="ion"
        title="Biến hóa năng thành điện năng"
        sub="Nguồn điện hóa học (pin Galvani) chuyển năng lượng của một phản ứng oxi hóa – khử tự phát thành điện năng."
      />

      <Pop delay={0.15} className="mt-5 flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/4 px-6 py-3.5">
        {[
          { icon: <Atom size={22} />, t: "Phản ứng oxi hóa – khử tự phát", c: "text-white/85 bg-white/8" },
          { icon: <Zap size={22} />, t: "Hóa năng → Điện năng", c: "text-volt bg-volt/12" },
          { icon: <Lightbulb size={22} />, t: "Thiết bị dùng điện", c: "text-ion bg-ion/12" },
        ].map((n, i) => (
          <div key={n.t} className="flex items-center gap-3">
            {i > 0 && (
              <svg width="90" height="14" className="overflow-visible">
                <line x1="0" y1="7" x2="90" y2="7" stroke="#ffd60a" strokeWidth="3" strokeDasharray="10 14" strokeLinecap="round" className="animate-dashflow" />
                <path d="M80 1 L90 7 L80 13" fill="none" stroke="#ffd60a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <span className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[18px] font-bold ${n.c}`}>
              {n.icon}
              {n.t}
            </span>
          </div>
        ))}
      </Pop>

      <div className="mt-5 grid min-h-0 flex-1 grid-cols-[360px_1fr] gap-6">
        <div className="flex flex-col gap-3">
          {SOURCES.map((x, i) => (
            <motion.button
              key={x.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + i * 0.1 }}
              onClick={() => setStep(i)}
              className={`relative flex flex-1 items-center gap-4 rounded-2xl border-2 px-5 text-left transition ${
                i === step ? "border-volt bg-volt/10 shadow-[0_0_30px_rgba(255,214,10,0.15)]" : "border-white/10 bg-white/4 hover:border-white/30"
              }`}
            >
              <x.Icon size={34} className={i === step ? "text-volt" : "text-white/60"} />
              <div>
                <div className="text-[21px] font-extrabold leading-tight">{x.name.split(" (")[0]}</div>
                <div className="text-[14px] text-white/55">{x.name.includes("(") ? x.name.split("(")[1].replace(")", "") : "nạp liên tục"}</div>
              </div>
              {x.star && (
                <span className="tag absolute -right-2 -top-2.5 flex items-center gap-1 rounded-full bg-volt px-2.5 py-1 text-[10px] font-bold text-coal shadow-lg">
                  <Star size={11} className="fill-coal" /> Pin khô ở đây
                </span>
              )}
            </motion.button>
          ))}
        </div>

        <div className="panel p-7">
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.28 }} className="h-full">
              <SourceDetail s={s} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  10. THẾ ĐIỆN CỰC TỪ ĐÂU RA                                          */
/* ------------------------------------------------------------------ */

function Plate({ metal }: { metal: "Zn" | "Cu" }) {
  const zn = metal === "Zn";
  const ys = [80, 130, 180, 230, 280];
  return (
    <svg viewBox="0 0 560 360" className="h-full w-full select-none" key={metal}>
      <defs>
        <linearGradient id="orZn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7c848e" />
          <stop offset="0.5" stopColor="#c6ccd4" />
          <stop offset="1" stopColor="#7c848e" />
        </linearGradient>
        <linearGradient id="orCu" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a4a1e" />
          <stop offset="0.5" stopColor="#e2905a" />
          <stop offset="1" stopColor="#8a4a1e" />
        </linearGradient>
      </defs>

      <rect x="116" y="20" width="430" height="320" rx="10" fill={zn ? "rgba(255,255,255,0.05)" : "rgba(56,189,248,0.1)"} stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
      <text x="530" y="46" textAnchor="end" fontSize="15" fill={zn ? "#ffffffaa" : "#7dd3fc"} fontFamily="IBM Plex Mono, monospace">
        {zn ? "dd ZnSO₄ 1 M" : "dd CuSO₄ 1 M"}
      </text>

      <rect x="58" y="20" width="58" height="320" rx="6" fill={zn ? "url(#orZn)" : "url(#orCu)"} stroke={zn ? "#5a6068" : "#6b3416"} strokeWidth="2" />
      <text x="87" y="316" textAnchor="middle" fontSize="22" fontWeight="900" fill="#0a0a0c" opacity="0.7" fontFamily="Be Vietnam Pro, sans-serif">{metal}</text>

      {zn
        ? ys.map((y, i) => (
            <g key={y} className="animate-blink-soft" style={{ animationDelay: `${i * 0.3}s` }}>
              <circle cx="87" cy={y} r="13" fill="#0a0a0c" stroke="#6ee7f0" strokeWidth="2.5" />
              <text x="87" y={y + 6} textAnchor="middle" fontSize="19" fontWeight="900" fill="#6ee7f0" fontFamily="IBM Plex Mono, monospace">−</text>
            </g>
          ))
        : [100, 200, 280].map((y, i) => (
            <g key={y} className="animate-blink-soft" style={{ animationDelay: `${i * 0.4}s` }}>
              <circle cx="87" cy={y} r="13" fill="#0a0a0c" stroke="#ffd60a" strokeWidth="2.5" />
              <text x="87" y={y + 6} textAnchor="middle" fontSize="19" fontWeight="900" fill="#ffd60a" fontFamily="IBM Plex Mono, monospace">+</text>
            </g>
          ))}

      {zn
        ? ys.map((y, i) => (
            <g key={y}>
              <animateTransform attributeName="transform" type="translate" values="0 0; 250 0; 0 0" dur="5s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
              <circle cx="146" cy={y} r="20" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
              <text x="146" y={y + 5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#fff" fontFamily="IBM Plex Mono, monospace">Zn²⁺</text>
            </g>
          ))
        : [80, 140, 200, 260].map((y, i) => (
            <g key={y}>
              <animateTransform attributeName="transform" type="translate" values="0 0; -260 0" dur="4.4s" begin={`${i * 0.9}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="4.4s" begin={`${i * 0.9}s`} repeatCount="indefinite" />
              <circle cx="470" cy={y} r="20" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2" />
              <text x="470" y={y + 5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#7dd3fc" fontFamily="IBM Plex Mono, monospace">Cu²⁺</text>
            </g>
          ))}

      <text x="330" y="322" textAnchor="middle" fontSize="23" fontWeight="800" fill={zn ? "#ffffff" : "#7dd3fc"} fontFamily="IBM Plex Mono, monospace" opacity="0.95">
        {zn ? "Zn → Zn²⁺ + 2e⁻" : "Cu²⁺ + 2e⁻ → Cu"}
      </text>
    </svg>
  );
}

export function SlideOrigin() {
  const { step, setStep } = useDeck();
  const zn = step === 0;
  return (
    <Page>
      <Header tag="Phần II · Thế điện cực" accent="ion" title="Vì sao một thanh kim loại có “điện thế”?" />

      <div className="mt-4 flex gap-3">
        <Pill active={zn} onClick={() => setStep(0)} accent="ion">Thanh kẽm trong dd Zn²⁺</Pill>
        <Pill active={!zn} onClick={() => setStep(1)} accent="ion">Thanh đồng trong dd Cu²⁺</Pill>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[640px_1fr] grid-rows-[minmax(0,1fr)] gap-6">
        <Pop delay={0.1} className="panel flex min-h-0 items-center overflow-hidden p-3">
          <Plate metal={zn ? "Zn" : "Cu"} />
        </Pop>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="flex flex-col gap-3.5">
            <div className="panel p-5">
              <div className="tag text-[11px] text-white/50">Cân bằng ở bề mặt điện cực</div>
              <div className="mt-1.5 font-mono text-[23px] font-bold text-white">{zn ? "Zn ⇌ Zn²⁺ + 2e⁻" : "Cu²⁺ + 2e⁻ ⇌ Cu"}</div>
            </div>

            <div className="panel flex-1 p-5">
              <p className="text-[19px] leading-[1.55] text-white/85">
                {zn ? (
                  <>
                    Kẽm <b className="text-ion">dễ nhường electron</b>: ion Zn²⁺ tan vào dung dịch, electron dư ở lại trên thanh kẽm →
                    thanh kẽm tích điện <b className="text-ion">âm</b> so với dung dịch.
                  </>
                ) : (
                  <>
                    Ion Cu²⁺ <b className="text-volt">dễ nhận electron</b>: chúng lấy electron của thanh đồng và bám vào → thanh đồng
                    thiếu electron, mang điện <b className="text-volt">dương</b> hơn kẽm.
                  </>
                )}
              </p>
              <div className="mt-4 rounded-xl border border-white/12 bg-coal/50 p-4 text-center">
                <div className="tag text-[11px] text-white/50">Thế điện cực chuẩn</div>
                <div className={`mt-1 font-mono text-[29px] font-black ${zn ? "text-ion" : "text-volt"}`}>
                  E°({zn ? "Zn²⁺/Zn" : "Cu²⁺/Cu"}) = {fmtE(zn ? -0.76 : 0.34)} V
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-volt/35 bg-volt/8 px-5 py-3.5 text-[16.5px] leading-snug text-white/85">
              <ChevronRight size={26} className="shrink-0 text-volt" />
              <span>
                Không đo được điện thế tuyệt đối của một điện cực → cần một <b className="text-volt">mốc so sánh</b>. Slide sau sẽ giới thiệu mốc đó.
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  11. ĐIỆN CỰC HYDROGEN CHUẨN                                         */
/* ------------------------------------------------------------------ */

function SHEDiagram({ temp, press, conc }: { temp: boolean; press: boolean; conc: boolean }) {
  const std = !temp && !press && !conc;
  return (
    <svg viewBox="0 0 280 400" className="h-full w-auto select-none">
      <line x1="140" y1="6" x2="140" y2="52" stroke="#aab2bd" strokeWidth="4" />
      <path d="M44 84 L44 270 Q44 298 72 298 L208 298 Q236 298 236 270 L236 84" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" strokeLinecap="round" />
      <rect x="47" y="140" width="186" height="156" rx="6" fill="#6ee7f0" opacity={conc ? 0.05 : 0.14} style={{ transition: "opacity .4s" }} />
      <text x="224" y="196" textAnchor="end" fontSize="15" fontWeight="700" fill="#6ee7f0" fontFamily="IBM Plex Mono, monospace">
        H⁺ {conc ? "0,1 M" : "1 M"}
      </text>
      <rect x="92" y="64" width="96" height="104" rx="12" fill="none" stroke={press ? "#fb7185" : "rgba(110,231,240,0.6)"} strokeWidth="2.5" strokeDasharray="6 5" style={{ transition: "stroke .4s" }} />
      <text x="120" y="40" textAnchor="end" fontSize="15" fontWeight="700" fill={press ? "#fb7185" : "#6ee7f0"} fontFamily="IBM Plex Mono, monospace">
        H₂ {press ? "2 bar" : "1 bar"}
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={[102, 112, 168, 178, 107][i]} cy="164" r="3.2" fill="#6ee7f0" opacity="0.85">
          <animate attributeName="cy" values="168;78" dur={`${(press ? 1.4 : 2.6) + i * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.4}s`} />
          <animate attributeName="opacity" values="0.95;0" dur={`${(press ? 1.4 : 2.6) + i * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.4}s`} />
        </circle>
      ))}
      <rect x="124" y="50" width="32" height="200" rx="4" fill="#c9ced4" stroke="#8a9098" strokeWidth="2" />
      <text x="140" y="232" textAnchor="middle" fontSize="16" fontWeight="800" fill="#33363c" fontFamily="Be Vietnam Pro, sans-serif">Pt</text>

      <g transform="translate(40 318)">
        <rect width="200" height="26" rx="13" fill={temp ? "rgba(251,113,133,0.15)" : "rgba(255,255,255,0.07)"} />
        <text x="100" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill={temp ? "#fb7185" : "#ffffffcc"} fontFamily="IBM Plex Mono, monospace">
          t = {temp ? "40 °C" : "25 °C (298 K)"}
        </text>
      </g>
      <g transform="translate(30 356)">
        <rect width="220" height="34" rx="17" fill={std ? "rgba(255,214,10,0.14)" : "rgba(251,113,133,0.14)"} stroke={std ? "#ffd60a" : "#fb7185"} strokeWidth="2" />
        <text x="110" y="23" textAnchor="middle" fontSize="16" fontWeight="800" fill={std ? "#ffd60a" : "#fb7185"} fontFamily="IBM Plex Mono, monospace">
          {std ? "E° = 0,00 V ✓" : "Chưa phải điều kiện chuẩn"}
        </text>
      </g>
    </svg>
  );
}

const METALS = {
  Zn: { e: -0.76, pair: "Zn²⁺/Zn" },
  Cu: { e: 0.34, pair: "Cu²⁺/Cu" },
  Ag: { e: 0.8, pair: "Ag⁺/Ag" },
} as const;

export function SlideSHE() {
  const [temp, setTemp] = useState(false);
  const [press, setPress] = useState(false);
  const [conc, setConc] = useState(false);
  const [metal, setMetal] = useState<keyof typeof METALS>("Zn");
  const m = METALS[metal];
  const neg = m.e < 0;
  const mark = (v: number) => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ",");

  const toggles = [
    { label: "Nhiệt độ", std: "25 °C", off: "40 °C", val: temp, set: setTemp },
    { label: "Áp suất H₂", std: "1 bar", off: "2 bar", val: press, set: setPress },
    { label: "Nồng độ H⁺", std: "1 M", off: "0,1 M", val: conc, set: setConc },
  ];

  return (
    <Page>
      <Header tag="Phần II · Mốc so sánh" accent="ion" title="Điện cực hydrogen chuẩn (SHE)" sub="Quy ước: E°(2H⁺/H₂) = 0,00 V. Mọi thế điện cực chuẩn khác đều được đo so với điện cực này." />

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[380px_1fr] grid-rows-[minmax(0,1fr)] gap-6">
        <Pop delay={0.1} className="panel flex min-h-0 flex-col items-center px-4 pb-4 pt-3">
          <div className="min-h-0 flex-1">
            <SHEDiagram temp={temp} press={press} conc={conc} />
          </div>
        </Pop>

        <div className="flex min-h-0 flex-col gap-3.5">
          <Pop delay={0.2} className="panel p-4">
            <div className="tag mb-2.5 text-[11px] text-white/50">Thử làm lệch điều kiện chuẩn</div>
            <div className="grid grid-cols-3 gap-3">
              {toggles.map((t) => (
                <button
                  key={t.label}
                  onClick={() => t.set(!t.val)}
                  className={`rounded-xl border-2 px-3 py-2.5 text-left transition ${t.val ? "border-rose-400/60 bg-rose-400/10" : "border-emerald-400/40 bg-emerald-400/8 hover:border-emerald-400/70"}`}
                >
                  <div className="text-[13px] text-white/55">{t.label}</div>
                  <div className={`font-mono text-[19px] font-bold ${t.val ? "text-rose-300" : "text-emerald-300"}`}>{t.val ? t.off : t.std}</div>
                </button>
              ))}
            </div>
          </Pop>

          <Pop delay={0.3} className="panel flex-1 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="tag text-[11px] text-white/50">Đo E° của kim loại bằng cách ghép với SHE</div>
              <div className="flex gap-2">
                {(Object.keys(METALS) as (keyof typeof METALS)[]).map((k) => (
                  <Pill key={k} active={metal === k} onClick={() => setMetal(k)} accent="ion">
                    {k}
                  </Pill>
                ))}
              </div>
            </div>

            <div className="mt-3.5 rounded-xl border border-white/12 bg-coal/50 px-5 py-3.5 font-mono text-[18px] leading-relaxed">
              {neg ? (
                <>
                  <span className="text-ion">(−) {metal} | {metal === "Ag" ? "Ag⁺" : m.pair.split("/")[0]} (1 M)</span> ‖ H⁺ (1 M) | H₂, Pt <span className="text-volt">(+)</span>
                </>
              ) : (
                <>
                  <span className="text-ion">(−) Pt, H₂ | H⁺ (1 M)</span> ‖ {m.pair.split("/")[0]} (1 M) | {metal} <span className="text-volt">(+)</span>
                </>
              )}
            </div>

            <div className="mt-3.5 text-[18px] leading-relaxed text-white/85">
              {neg ? (
                <>
                  {metal} đứng trước H₂: {metal} nhường e cho H⁺ → <b className="text-ion">{metal} là cực âm</b>.
                  <div className="mt-1 font-mono text-volt">E°pin = 0 − E°({m.pair}) = {mark(-m.e)} V ⇒ E°({m.pair}) = {mark(m.e)} V</div>
                </>
              ) : (
                <>
                  {metal} đứng sau H₂: H₂ nhường e cho ion kim loại → <b className="text-ion">SHE là cực âm</b>.
                  <div className="mt-1 font-mono text-volt">E°pin = E°({m.pair}) − 0 = {mark(m.e)} V ⇒ E°({m.pair}) = +{Math.abs(m.e).toFixed(2).replace(".", ",")} V</div>
                </>
              )}
            </div>

            <div className="mt-3 text-[15px] text-white/55">
              → <b className="text-white/80">E° &lt; 0</b>: kim loại mạnh hơn H₂ (dễ nhường e) · <b className="text-white/80">E° &gt; 0</b>: yếu hơn H₂
            </div>
          </Pop>
        </div>
      </div>
    </Page>
  );
}
