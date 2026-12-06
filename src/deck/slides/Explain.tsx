import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowDown, Play, Pause, Zap } from "lucide-react";
import { Header, Page, Pop } from "../ui";
import { useDeck } from "../ctx";

/* ------------------------------------------------------------------ */
/*  14. GIẢI THÍCH PIN KHÔ BẰNG THẾ ĐIỆN CỰC                            */
/* ------------------------------------------------------------------ */

const STAGES = [
  { t: "Xác định hai cặp oxi hóa – khử", s: "Pin khô gồm những cặp nào?" },
  { t: "So sánh thế điện cực", s: "Cặp nào là cực âm, cực dương?" },
  { t: "Viết bán phản ứng & phản ứng tổng", s: "Điều gì xảy ra ở mỗi cực?" },
  { t: "Tính E°pin & dòng electron", s: "Vì sao ≈ 1,5 V?" },
];

function StageA() {
  const cards = [
    { pair: "Zn²⁺/Zn", e: "−0,76 V", half: "Zn²⁺ + 2e⁻ ⇌ Zn", ox: "Zn²⁺ (dạng oxi hóa)", red: "Zn (dạng khử)", c: "#6ee7f0", note: "Có trong vỏ kẽm" },
    { pair: "MnO₂/Mn₂O₃", e: "≈ +0,74 V", half: "2MnO₂ + 2NH₄⁺ + 2e⁻ ⇌ Mn₂O₃ + 2NH₃ + H₂O", ox: "MnO₂ (dạng oxi hóa)", red: "Mn₂O₃ (dạng khử)", c: "#ffd60a", note: "Có trong hỗn hợp cực dương (môi trường NH₄⁺)" },
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="grid flex-1 grid-cols-2 gap-5">
        {cards.map((c, i) => (
          <motion.div key={c.pair} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.2 }} className="flex flex-col rounded-2xl border-2 p-5" style={{ borderColor: `${c.c}66`, background: `${c.c}10` }}>
            <div className="tag text-[11px]" style={{ color: c.c }}>Cặp oxi hóa – khử {i + 1}</div>
            <div className="mt-2 font-mono text-[34px] font-black" style={{ color: c.c }}>{c.pair}</div>
            <div className="mt-1 font-mono text-[26px] font-bold text-white">E° = {c.e}</div>
            <div className="mt-5 rounded-xl bg-coal/50 px-4 py-3.5">
              <div className="tag text-[10px] normal-case text-white/45">Nửa phản ứng</div>
              <div className="mt-1 font-mono text-[18px] font-semibold leading-snug text-white/90">{c.half}</div>
            </div>
            <div className="mt-auto space-y-1.5 border-t border-white/12 pt-3 text-[17px] text-white/80">
              <div>{c.ox}</div>
              <div>{c.red}</div>
              <div className="text-[14.5px] text-white/50">{c.note}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-4 text-center text-[18px] text-white/70">
        <b className="text-white">Pin khô = ghép hai cặp oxi hóa – khử</b> có thế điện cực chênh lệch nhau.
      </motion.div>
    </div>
  );
}

function StageB() {
  const pos = (e: number) => `${((e + 1) / 2) * 100}%`;
  return (
    <div className="flex h-full flex-col">
      <div className="relative mx-6 mt-10 h-[170px]">
        <div className="absolute inset-x-0 top-[78px] h-[4px] rounded bg-white/15" />
        {[-1, -0.5, 0, 0.5, 1].map((t) => (
          <div key={t} className="absolute top-[70px] -translate-x-1/2" style={{ left: pos(t) }}>
            <div className="mx-auto h-5 w-[2px] bg-white/30" />
            <div className="mt-1 text-center font-mono text-[13px] text-white/50">{t === 0 ? "0" : (t > 0 ? "+" : "−") + Math.abs(t).toFixed(1).replace(".", ",")}</div>
          </div>
        ))}
        <div className="absolute -top-1 text-[13px] text-white/45" style={{ left: pos(0), transform: "translateX(-50%)" }}>
          E° (V)
        </div>

        {[
          { e: -0.76, label: "Zn²⁺/Zn", sub: "−0,76 V", c: "#6ee7f0" },
          { e: 0.74, label: "MnO₂/Mn₂O₃", sub: "+0,74 V", c: "#ffd60a" },
        ].map((m) => (
          <motion.div key={m.label} initial={{ left: "50%", opacity: 0 }} animate={{ left: pos(m.e), opacity: 1 }} transition={{ type: "spring", stiffness: 60, damping: 13, delay: 0.2 }} className="absolute" style={{ top: 22, transform: "translateX(-50%)" }}>
            <div className="text-center font-mono text-[15px] font-bold" style={{ color: m.c }}>{m.label}</div>
            <div className="mx-auto mt-1.5 flex h-[34px] w-[34px] items-center justify-center rounded-full border-[3px]" style={{ borderColor: m.c, background: `${m.c}33`, boxShadow: `0 0 24px ${m.c}88` }}>
              <span className="h-3 w-3 rounded-full" style={{ background: m.c }} />
            </div>
          </motion.div>
        ))}

        <motion.div initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.9, duration: 0.6 }} className="absolute top-[132px] h-[3px] origin-left bg-gradient-to-r from-ion to-volt" style={{ left: pos(-0.76), width: "75%" }} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="absolute top-[138px] -translate-x-1/2 rounded-full bg-white/10 px-4 py-1 font-mono text-[18px] font-bold text-white" style={{ left: "50%" }}>
          ΔE = 1,50 V
        </motion.div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="rounded-2xl border-2 border-ion/50 bg-ion/10 p-4">
          <div className="text-[20px] font-extrabold text-ion">Zn: E nhỏ hơn → CỰC ÂM</div>
          <div className="mt-1 text-[16.5px] text-white/75">Anode — kẽm nhường electron, xảy ra sự <b>oxi hóa</b>.</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} className="rounded-2xl border-2 border-volt/50 bg-volt/10 p-4">
          <div className="text-[20px] font-extrabold text-volt">MnO₂: E lớn hơn → CỰC DƯƠNG</div>
          <div className="mt-1 text-[16.5px] text-white/75">Cathode — MnO₂ nhận electron, xảy ra sự <b>khử</b>.</div>
        </motion.div>
      </div>
    </div>
  );
}

function StageC() {
  const rows = [
    { tag: "Cực âm (−) · oxi hóa", c: "#6ee7f0", eq: "Zn → Zn²⁺ + 2e⁻", d: 0.1 },
    { tag: "Cực dương (+) · khử", c: "#ffd60a", eq: "2MnO₂ + 2NH₄⁺ + 2e⁻ → Mn₂O₃ + 2NH₃ + H₂O", d: 0.7 },
  ];
  return (
    <div className="flex h-full flex-col gap-3.5">
      {rows.map((r) => (
        <motion.div key={r.tag} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: r.d, duration: 0.5 }} className="rounded-2xl border-2 px-5 py-4" style={{ borderColor: `${r.c}66`, background: `${r.c}0f` }}>
          <div className="tag text-[11px]" style={{ color: r.c }}>{r.tag}</div>
          <div className="mt-1 font-mono text-[24px] font-bold text-white">{r.eq}</div>
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="flex items-center justify-center gap-2 text-white/60">
        <ArrowDown size={20} /> <span className="text-[15px]">cộng hai bán phản ứng (2e⁻ triệt tiêu)</span>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, duration: 0.5 }} className="rounded-2xl border-2 border-white/30 bg-white/8 px-5 py-4 shadow-[0_0_40px_rgba(255,214,10,0.12)]">
        <div className="tag text-[11px] text-white/60">Phản ứng tổng cộng</div>
        <div className="mt-1 font-mono text-[22px] font-bold leading-snug text-volt">Zn + 2MnO₂ + 2NH₄⁺ → Zn²⁺ + Mn₂O₃ + 2NH₃ + H₂O</div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-auto text-[15px] text-white/55">
        NH₃ sinh ra kết hợp với Zn²⁺ tạo phức [Zn(NH₃)₂]²⁺ nên không tích khí trong pin.
      </motion.div>
    </div>
  );
}

function StageD() {
  const wire = "M110,150 L110,70 L440,70 L440,150";
  return (
    <div className="flex h-full flex-col gap-3">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-volt/40 bg-volt/8 px-5 py-3.5 font-mono">
        <div className="text-[17px] text-white/70">E°pin = E(+) − E(−)</div>
        <div className="mt-0.5 text-[24px] font-bold text-white">
          = (+0,74) − (−0,76) = <span className="text-[34px] font-black text-volt">1,50 V</span>
        </div>
      </motion.div>

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl border border-white/10 bg-coal/50">
        <svg viewBox="0 0 560 290" className="h-full w-full">
          <path d={wire} fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <path d={wire} fill="none" stroke="#6ee7f0" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 14" className="animate-dashflow" />
          {[0, 1.2, 2.4, 3.6].map((d) => (
            <circle key={d} r="6" fill="#6ee7f0" opacity="0" className="glow-ion">
              <set attributeName="opacity" to="1" begin={`${d}s`} />
              <animateMotion dur="4.8s" begin={`${d}s`} repeatCount="indefinite" path={wire} />
            </circle>
          ))}
          {/* pin */}
          <g>
            <rect x="60" y="150" width="100" height="112" rx="12" fill="#c6ccd4" stroke="#5a6068" strokeWidth="2" />
            <rect x="70" y="160" width="80" height="92" rx="7" fill="#e7dfc9" />
            <rect x="80" y="168" width="60" height="76" rx="5" fill="#4a3b2c" />
            <rect x="102" y="162" width="16" height="86" rx="4" fill="#2f2f35" />
            <text x="110" y="282" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffffffcc" fontFamily="Be Vietnam Pro, sans-serif">Pin khô</text>
            <text x="40" y="146" fontSize="22" fontWeight="900" fill="#6ee7f0" fontFamily="IBM Plex Mono, monospace">−</text>
            <text x="164" y="146" fontSize="22" fontWeight="900" fill="#ffd60a" fontFamily="IBM Plex Mono, monospace">+</text>
          </g>
          {/* vôn kế */}
          <circle cx="275" cy="70" r="40" fill="#111114" stroke="#ffd60a" strokeWidth="4" />
          <text x="275" y="62" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffd60a" fontFamily="IBM Plex Mono, monospace">1,5 V</text>
          <text x="275" y="92" textAnchor="middle" fontSize="28" fontWeight="900" fill="#ffd60a" fontFamily="IBM Plex Mono, monospace">V</text>
          {/* bóng đèn */}
          <circle cx="440" cy="200" r="64" fill="#ffd60a" opacity="0.22" className="animate-blink-soft" />
          <circle cx="440" cy="200" r="30" fill="#fff7cf" stroke="#b98a00" strokeWidth="3" />
          <path d="M428 210 L434 188 L441 204 L447 186 L453 210" fill="none" stroke="#8a5f14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="424" y="228" width="32" height="22" rx="4" fill="#6b7280" />
          <text x="440" y="274" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffffffcc" fontFamily="Be Vietnam Pro, sans-serif">Bóng đèn</text>
          <text x="275" y="136" textAnchor="middle" fontSize="14" fontWeight="700" fill="#6ee7f0" fontFamily="IBM Plex Mono, monospace">e⁻ đi từ Zn (−) → mạch ngoài → MnO₂ (+)</text>
        </svg>
      </div>
    </div>
  );
}

export function SlideExplain() {
  const { step, setStep } = useDeck();
  const Stage = [StageA, StageB, StageC, StageD][step];
  return (
    <Page>
      <Header tag="Phần II · Áp dụng vào pin khô" accent="ion" title="Giải thích pin khô bằng thế điện cực" />

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-[330px_1fr] grid-rows-[minmax(0,1fr)] gap-6">
        <div className="relative flex min-h-0 flex-col gap-3">
          <div className="absolute bottom-8 left-[27px] top-8 w-[3px] rounded bg-white/10" />
          {STAGES.map((s, i) => {
            const done = i < step;
            const on = i === step;
            return (
              <motion.button
                key={s.t}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.09 }}
                onClick={() => setStep(i)}
                className={`relative flex flex-1 items-center gap-4 rounded-2xl border-2 px-4 text-left transition ${on ? "border-ion bg-ion/10 shadow-[0_0_30px_rgba(110,231,240,0.15)]" : "border-white/10 bg-white/4 hover:border-white/30"}`}
              >
                <span className={`z-10 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full font-mono text-[17px] font-black ${on ? "bg-ion text-coal" : done ? "bg-ion/40 text-coal" : "bg-coal-3 text-white/60 ring-2 ring-white/20"}`}>
                  {i + 1}
                </span>
                <div>
                  <div className={`text-[18px] font-extrabold leading-tight ${on ? "text-ion" : "text-white/85"}`}>{s.t}</div>
                  <div className="text-[14px] text-white/50">{s.s}</div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <Pop delay={0.15} className="panel relative min-h-0 overflow-hidden p-6">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }} className="h-full">
              <Stage />
            </motion.div>
          </AnimatePresence>
        </Pop>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  15. PIN CẠN DẦN                                                     */
/* ------------------------------------------------------------------ */

function mix(a: number[], b: number[], t: number) {
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
}

export function SlideDischarge() {
  const [t, setT] = useState(0);
  const [tried, setTried] = useState(false);
  const [playing, setPlaying] = useState(false);

  // tự chạy
  const timer = useRef<number | null>(null);
  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);
  const play = () => {
    if (playing) {
      stop();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    let cur = t >= 100 ? 0 : t;
    setT(cur);
    stop();
    timer.current = window.setInterval(() => {
      cur += 1.2;
      if (cur >= 100) {
        cur = 100;
        stop();
        setPlaying(false);
      }
      setT(cur);
    }, 60);
  };

  const p = t / 100;
  const volt = 1.55 - 0.75 * Math.pow(p, 1.4);
  const bright = Math.max(0, Math.min(1, (volt - 0.8) / 0.75));
  const wall = 20 - 17 * p;
  const zn = Math.round(100 - t);
  const mn = Math.round(100 - t * 0.95);
  const nh = Math.round(100 - t * 0.9);
  const state = volt > 1.3 ? { txt: "Pin còn đầy", c: "#4ade80" } : volt > 1.0 ? { txt: "Đèn mờ dần", c: "#ffd60a" } : { txt: "Pin cạn — E < 1 V", c: "#fb7185" };

  return (
    <Page>
      <Header tag="Phần II · Nguồn điện không phải vô tận" accent="ion" title="Vì sao pin yếu dần và không sạc lại được?" />

      <div className="mt-3 grid min-h-0 flex-1 grid-cols-[340px_250px_1fr] grid-rows-[minmax(0,1fr)] gap-5">
        {/* cột 1: mặt cắt + thanh trượt */}
        <Pop delay={0.1} className="panel flex min-h-0 flex-col p-4">
          <div className="min-h-0 flex-1">
            <svg viewBox="0 0 220 300" className="h-full w-full">
              <rect x="86" y="6" width="48" height="16" rx="5" fill="#ecc24a" stroke="#5c400c" strokeWidth="1.5" />
              <rect x="30" y="22" width="160" height="268" rx="14" fill="#aab2bd" />
              <rect x={30 + wall} y={22 + wall} width={160 - 2 * wall} height={268 - 2 * wall} rx="8" fill="#e7dfc9" />
              <rect x="58" y="44" width="104" height="226" rx="6" fill="#3a2e22" />
              <rect x="58" y="44" width="104" height="226" rx="6" fill="#9a4e2a" opacity={p * 0.95} />
              <rect x="100" y="30" width="20" height="248" rx="4" fill="#2f2f35" />
              {p > 0.3 &&
                [0, 1, 2].map((i) => (
                  <circle key={i} cx={70 + i * 40} cy="250" r="4" fill="#ffffff" opacity="0.7">
                    <animate attributeName="cy" values="250;60" dur={`${2.4 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.7}s`} />
                    <animate attributeName="opacity" values="0.8;0" dur={`${2.4 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.7}s`} />
                  </circle>
                ))}
              {p > 0.85 &&
                [0, 1].map((i) => (
                  <circle key={i} cx={i === 0 ? 30 : 190} cy="200" r="4" fill="#9a8a6a">
                    <animate attributeName="cy" values="200;290" dur="1.6s" repeatCount="indefinite" begin={`${i * 0.6}s`} />
                    <animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite" begin={`${i * 0.6}s`} />
                  </circle>
                ))}
            </svg>
          </div>
          <div className="mt-2">
            <div className="mb-2 flex items-center justify-between text-[14px]">
              <span className="font-semibold text-white/75">Thời gian sử dụng</span>
              <span className="font-mono font-bold text-volt">{Math.round(t)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={t}
              className="slider"
              style={{ ["--p" as string]: `${t}%` }}
              onChange={(e) => setT(Number(e.target.value))}
              onPointerUp={(e) => e.currentTarget.blur()}
            />
            <button onClick={play} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 py-2 text-[15px] font-bold text-white/80 transition hover:border-volt/60 hover:text-volt">
              {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Dừng" : "Chạy tự động"}
            </button>
          </div>
        </Pop>

        {/* cột 2: đèn + vôn kế */}
        <Pop delay={0.2} className="panel flex min-h-0 flex-col items-center justify-between p-4">
          <svg viewBox="0 0 200 200" className="h-[190px] w-[190px] overflow-visible">
            <defs>
              <radialGradient id="dlGlow">
                <stop offset="0" stopColor="#ffd60a" stopOpacity="0.95" />
                <stop offset="0.55" stopColor="#ffd60a" stopOpacity="0.35" />
                <stop offset="1" stopColor="#ffd60a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="86" r={46 + 58 * bright} fill="url(#dlGlow)" opacity={0.1 + 0.9 * bright} />
            <circle cx="100" cy="86" r="42" fill={`rgba(255,247,207,${0.25 + 0.75 * bright})`} stroke="#b98a00" strokeWidth="3" />
            <path d="M84 100 L92 70 L101 92 L109 68 L117 100" fill="none" stroke={mix([110, 80, 30], [255, 190, 40], bright)} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="82" y="128" width="36" height="28" rx="5" fill="#6b7280" />
            <rect x="86" y="156" width="28" height="10" rx="3" fill="#4b5563" />
          </svg>
          <div className="text-center">
            <div className="tag text-[10px] text-white/50">Sức điện động</div>
            <div className="font-mono text-[50px] font-black leading-none" style={{ color: state.c }}>
              {volt.toFixed(2).replace(".", ",")}
            </div>
            <div className="font-mono text-[18px] text-white/60">vôn</div>
          </div>
          <div className="rounded-full px-4 py-2 text-[15px] font-bold" style={{ background: `${state.c}22`, color: state.c }}>
            {state.txt}
          </div>
        </Pop>

        {/* cột 3: thanh tiêu hao + giải thích */}
        <Pop delay={0.3} className="panel flex min-h-0 flex-col p-5">
          <div className="tag text-[11px] text-white/50">Chất phản ứng còn lại</div>
          <div className="mt-3 space-y-3.5">
            {[
              { k: "Vỏ kẽm (Zn)", v: zn, c: "#aab2bd" },
              { k: "MnO₂", v: mn, c: "#a07a52" },
              { k: "NH₄⁺ trong hồ điện li", v: nh, c: "#e7dfc9" },
            ].map((b) => (
              <div key={b.k}>
                <div className="mb-1 flex justify-between text-[15px]">
                  <span className="font-semibold text-white/80">{b.k}</span>
                  <span className="font-mono text-white/55">{b.v}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/10">
                  <div className="h-full rounded-full transition-all duration-200" style={{ width: `${b.v}%`, background: b.c }} />
                </div>
              </div>
            ))}
          </div>

          <ul className="mt-4 space-y-2.5 text-[15.5px] leading-snug text-white/80">
            <li className="flex gap-2.5">
              <Zap size={17} className="mt-1 shrink-0 text-volt" />
              <span>Zn → Zn²⁺ + 2e⁻ liên tục: <b>vỏ kẽm mỏng dần</b>, có thể thủng và rò rỉ.</span>
            </li>
            <li className="flex gap-2.5">
              <Zap size={17} className="mt-1 shrink-0 text-volt" />
              <span>Chất phản ứng cạn, sản phẩm tích tụ → <b>thế điện cực thay đổi</b>, E giảm.</span>
            </li>
          </ul>

          <div className="mt-auto">
            {!tried ? (
              <button onClick={() => setTried(true)} className="flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-[16px] font-bold text-coal transition hover:bg-volt-soft">
                <Zap size={16} strokeWidth={2.6} /> Thử sạc pin khô này
              </button>
            ) : (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 rounded-xl border-2 border-rose-400/55 bg-rose-400/10 p-3.5 text-[15px] font-semibold leading-snug text-rose-200">
                <AlertTriangle size={24} className="shrink-0" />
                Đừng! Phản ứng trong pin khô chỉ xảy ra một chiều — dòng điện nạp không khôi phục được Zn, chỉ làm pin nóng, phồng, rò rỉ, có thể nổ.
              </motion.div>
            )}
          </div>
        </Pop>
      </div>
    </Page>
  );
}
