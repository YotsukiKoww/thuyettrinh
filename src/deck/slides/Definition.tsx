import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCw, Check, X, Star, Play, Pause, BatteryCharging, Gauge, Atom } from "lucide-react";
import { Header, Page, Pop } from "../ui";
import { useAutoplay, useDeck } from "../ctx";
import { TIMELINE } from "../../data";

/* ------------------------------------------------------------------ */
/*  4. PIN KHÔ LÀ GÌ                                                    */
/* ------------------------------------------------------------------ */

function WetCell() {
  return (
    <svg viewBox="0 0 200 250" className="h-[230px] w-auto">
      <path d="M32 30 L32 205 Q32 232 58 232 L142 232 Q168 232 168 205 L168 30" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="4" strokeLinecap="round" />
      <path d="M35 98 Q 60 90 85 98 T 135 98 T 165 98 L165 205 Q165 229 142 229 L58 229 Q35 229 35 205 Z" fill="rgba(110,231,240,0.28)" />
      <rect x="62" y="46" width="22" height="150" rx="4" fill="#aab2bd" stroke="#5a6068" strokeWidth="1.5" />
      <rect x="116" y="46" width="22" height="150" rx="4" fill="#d98a4b" stroke="#6b3416" strokeWidth="1.5" />
      <circle cx="100" cy="150" r="3" fill="#6ee7f0" opacity="0.7" />
      <circle cx="96" cy="170" r="2.4" fill="#6ee7f0" opacity="0.7" />
      <circle cx="105" cy="130" r="2" fill="#6ee7f0" opacity="0.7" />
    </svg>
  );
}

function DryMini() {
  return (
    <svg viewBox="0 0 200 250" className="h-[230px] w-auto">
      <rect x="86" y="6" width="28" height="18" rx="5" fill="#ecc24a" stroke="#5c400c" strokeWidth="1.5" />
      <rect x="40" y="22" width="120" height="216" rx="14" fill="#aab2bd" stroke="#5a6068" strokeWidth="2" />
      <rect x="50" y="32" width="100" height="196" rx="8" fill="#e7dfc9" />
      <rect x="64" y="40" width="72" height="180" rx="6" fill="#4a3b2c" />
      <rect x="92" y="30" width="16" height="190" rx="4" fill="#2f2f35" />
      <path d="M40 22 H160" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
    </svg>
  );
}

function Drips() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[218px] flex justify-center gap-6">
      {[0, 0.35, 0.7].map((d) => (
        <motion.span
          key={d}
          className="h-3.5 w-3.5 rounded-full bg-ion/80"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [0, 70], opacity: [1, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: d, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

export function SlideDefinition() {
  const [flipped, setFlipped] = useState(false);
  return (
    <Page>
      <Header tag="Phần I · Pin khô là gì?" title="Pin khô: nguồn điện hóa học “không đổ”" />

      <div className="mt-6 grid min-h-0 flex-1 grid-cols-[520px_1fr] gap-7">
        <div className="flex flex-col gap-4">
          <Pop delay={0.15} className="panel p-6">
            <p className="text-[21px] leading-[1.55] text-white/90">
              <b className="text-volt">Pin khô</b> (pin Leclanché, pin kẽm–cacbon) là <b>nguồn điện hóa học</b> biến{" "}
              <span className="text-ion">hóa năng</span> thành <span className="text-volt">điện năng</span> nhờ phản ứng
              oxi hóa – khử. Chất điện li được trộn thành <b>hồ đặc</b> nên pin không bị đổ ra ngoài.
            </p>
          </Pop>

          {[
            { icon: <BatteryCharging size={24} />, t: "Pin sơ cấp", d: "Dùng một lần, không sạc lại được" },
            { icon: <Gauge size={24} />, t: "Sức điện động ≈ 1,5 V", d: "Con số quen thuộc trên pin AA, AAA, D" },
            { icon: <Atom size={24} />, t: "Zn (−)  |  than chì, MnO₂ (+)", d: "Hai điện cực và hồ NH₄Cl, ZnCl₂" },
          ].map((f, i) => (
            <Pop key={f.t} delay={0.25 + i * 0.1} className="panel flex items-center gap-4 p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-volt/15 text-volt">{f.icon}</span>
              <div>
                <div className="text-[19px] font-bold">{f.t}</div>
                <div className="text-[15px] text-white/60">{f.d}</div>
              </div>
            </Pop>
          ))}
        </div>

        <Pop delay={0.3} className="panel relative flex flex-col p-6">
          <div className="mb-1 flex items-center justify-between">
            <div>
              <div className="tag text-[11px] text-white/50">Thí nghiệm nhỏ</div>
              <div className="text-[22px] font-extrabold">Lật ngược cả hai pin!</div>
            </div>
            <button
              onClick={() => setFlipped(!flipped)}
              className="flex items-center gap-2.5 rounded-full bg-volt px-6 py-3 text-[17px] font-bold text-coal shadow-[0_0_28px_rgba(255,214,10,0.4)] transition hover:bg-volt-soft"
            >
              <RotateCw size={18} strokeWidth={2.6} className={flipped ? "rotate-180 transition" : "transition"} />
              {flipped ? "Lật lại" : "Lật ngược"}
            </button>
          </div>

          <div className="mt-3 grid flex-1 grid-cols-2 gap-5">
            {[
              { k: "wet", title: "Pin “ướt” (dung dịch lỏng)", Comp: WetCell, tone: "rose" },
              { k: "dry", title: "Pin khô (hồ đặc)", Comp: DryMini, tone: "emerald" },
            ].map(({ k, title, Comp, tone }) => (
              <div key={k} className="relative flex flex-col items-center rounded-2xl border border-white/10 bg-coal/40 pt-4">
                <div className="text-[16px] font-bold text-white/85">{title}</div>
                <div className="relative mt-3 h-[250px]">
                  <motion.div animate={{ rotate: flipped ? 180 : 0 }} transition={{ type: "spring", stiffness: 55, damping: 11 }}>
                    <Comp />
                  </motion.div>
                  {flipped && k === "wet" && <Drips />}
                </div>
                <div className="mt-auto flex h-[84px] items-center px-4 pb-3 text-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={String(flipped)}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`flex items-center gap-2 text-[16px] font-semibold leading-snug ${
                        flipped ? (tone === "rose" ? "text-rose-300" : "text-emerald-300") : "text-white/60"
                      }`}
                    >
                      {flipped && (tone === "rose" ? <X size={20} className="shrink-0" /> : <Check size={20} className="shrink-0" />)}
                      {flipped
                        ? k === "wet"
                          ? "Chất lỏng đổ ra — hỏng thiết bị, nguy hiểm"
                          : "Hồ đặc giữ nguyên — dùng ở mọi tư thế"
                        : k === "wet"
                        ? "Điện cực ngâm trong dung dịch lỏng"
                        : "Điện cực bọc trong hồ NH₄Cl đặc"}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </Pop>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  5. LỊCH SỬ                                                          */
/* ------------------------------------------------------------------ */

export function SlideTimeline() {
  const { step, setStep } = useDeck();
  const { playing, toggle } = useAutoplay(TIMELINE.length - 1, 2800);
  const t = TIMELINE[step];
  const N = TIMELINE.length;

  return (
    <Page>
      <div className="flex items-start justify-between">
        <Header tag="Phần I · Lịch sử ra đời" title="Từ chồng đĩa Volta đến pin khô" />
        <button
          onClick={toggle}
          className={`mt-2 flex items-center gap-2 rounded-full px-5 py-2.5 text-[16px] font-bold transition ${
            playing ? "bg-volt text-coal" : "border border-white/25 text-white/80 hover:border-volt/60 hover:text-volt"
          }`}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Dừng" : "Tự chạy"}
        </button>
      </div>

      <div className="relative mt-8">
        <div className="absolute left-[8.333%] right-[8.333%] top-[22px] h-[4px] rounded bg-white/10">
          <motion.div className="h-full rounded bg-volt shadow-[0_0_14px_rgba(255,214,10,0.6)]" animate={{ width: `${(step / (N - 1)) * 100}%` }} transition={{ duration: 0.5 }} />
        </div>
        <div className="grid grid-cols-6">
          {TIMELINE.map((e, i) => (
            <button key={e.year} onClick={() => setStep(i)} className="group flex flex-col items-center outline-none">
              <span
                className={`z-10 flex h-12 w-12 items-center justify-center rounded-full border-[3px] font-mono text-[16px] font-bold transition-all ${
                  i <= step ? "border-volt bg-volt text-coal" : "border-white/25 bg-coal-2 text-white/50 group-hover:border-white/60"
                } ${i === step ? "scale-125 shadow-[0_0_30px_rgba(255,214,10,0.65)]" : ""}`}
              >
                {e.star ? <Star size={20} className="fill-coal" /> : i + 1}
              </span>
              <span className={`mt-3.5 font-mono text-[26px] font-bold transition ${i === step ? "text-volt" : "text-white/55"}`}>{e.year}</span>
              <span className={`mt-0.5 text-[15px] font-semibold transition ${i === step ? "text-white" : "text-white/45"}`}>{e.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 min-h-0 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className={`panel grid h-full grid-cols-[300px_1fr] items-center gap-8 px-8 ${t.star ? "border-volt/50 shadow-[0_0_50px_rgba(255,214,10,0.12)]" : ""}`}
          >
            <div className="text-center">
              <div className="text-stroke-volt font-mono text-[96px] font-black leading-none">{t.year}</div>
              <div className="mt-2 text-[17px] font-semibold text-white/70">{t.who}</div>
            </div>
            <div className="border-l border-white/12 pl-8">
              <div className="flex items-center gap-3">
                <h3 className="text-[32px] font-extrabold">{t.title}</h3>
                {t.star && (
                  <span className="tag flex items-center gap-1.5 rounded-full bg-volt px-3 py-1 text-[11px] font-bold text-coal">
                    <Star size={12} className="fill-coal" /> Đối tượng của bài
                  </span>
                )}
              </div>
              <p className="mt-2 text-[20px] leading-relaxed text-white/80">{t.text}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-[16px]">
                  <span className="text-white/50">Điện cực: </span>
                  <b className="font-mono text-volt">{t.electrodes}</b>
                </span>
                <span className="rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-[16px]">
                  <span className="text-white/50">Chất điện li: </span>
                  <b className="text-ion">{t.electrolyte}</b>
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Page>
  );
}
