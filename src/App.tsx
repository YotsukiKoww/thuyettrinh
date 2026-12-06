import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize, Minimize, StickyNote, Crosshair, X, Zap, Timer } from "lucide-react";
import { SLIDES, PARTS } from "./deck/slides";
import { DeckCtx } from "./deck/ctx";

const W = 1280;
const H = 720;

function readHash() {
  const n = parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) ? Math.max(0, Math.min(SLIDES.length - 1, n - 1)) : 0;
}

function Clock() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setS((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, []);
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return (
    <button onClick={() => setS(0)} title="Đồng hồ thuyết trình — bấm để đặt lại" className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[13px] text-white/60 transition hover:bg-white/8 hover:text-white">
      <Timer size={15} />
      {mm}:{ss}
    </button>
  );
}

function IconBtn({ active, onClick, title, children }: { active?: boolean; onClick: () => void; title: string; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${active ? "bg-volt text-coal" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [index, setIndex] = useState(readHash);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [overview, setOverview] = useState(false);
  const [notes, setNotes] = useState(false);
  const [laser, setLaser] = useState(false);
  const [full, setFull] = useState(false);
  const [idle, setIdle] = useState(false);
  const [scale, setScale] = useState(0.6);
  const [laserPos, setLaserPos] = useState({ x: -100, y: -100 });

  const areaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const slide = SLIDES[index];
  const maxStep = slide.steps ?? 0;

  /* ---------- scale stage to fit ---------- */
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setScale(Math.max(0.2, Math.min(r.width / W, r.height / H)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------- hash sync ---------- */
  useEffect(() => {
    window.history.replaceState(null, "", `#${index + 1}`);
    document.title = `${index + 1}/${SLIDES.length} · Pin khô — Hóa học 12`;
  }, [index]);

  /* ---------- navigation ---------- */
  const go = useCallback(
    (i: number, st = 0) => {
      const c = Math.max(0, Math.min(SLIDES.length - 1, i));
      setDir(c >= index ? 1 : -1);
      setIndex(c);
      setStep(st);
      setOverview(false);
    },
    [index],
  );

  const next = useCallback(() => {
    if (step < maxStep) setStep(step + 1);
    else if (index < SLIDES.length - 1) go(index + 1, 0);
  }, [step, maxStep, index, go]);

  const prev = useCallback(() => {
    if (step > 0) setStep(step - 1);
    else if (index > 0) go(index - 1, SLIDES[index - 1].steps ?? 0);
  }, [step, index, go]);

  const goTo = useCallback(
    (id: string) => {
      const i = SLIDES.findIndex((s) => s.id === id);
      if (i >= 0) go(i, 0);
    },
    [go],
  );

  /* ---------- fullscreen ---------- */
  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen().catch(() => {});
  }, []);
  useEffect(() => {
    const fn = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", fn);
    return () => document.removeEventListener("fullscreenchange", fn);
  }, []);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if (typing) return;
      const k = e.key;
      if (k === "ArrowRight" || k === "PageDown" || (k === " " && tag !== "BUTTON")) {
        e.preventDefault();
        next();
      } else if (k === "ArrowLeft" || k === "PageUp") {
        e.preventDefault();
        prev();
      } else if (k === "Home") go(0);
      else if (k === "End") go(SLIDES.length - 1);
      else if (k === "f" || k === "F") toggleFull();
      else if (k === "g" || k === "G") setOverview((o) => !o);
      else if (k === "n" || k === "N") setNotes((o) => !o);
      else if (k === "l" || k === "L") setLaser((o) => !o);
      else if (k === "Escape") setOverview(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, toggleFull]);

  /* ---------- idle (hide bar in fullscreen) ---------- */
  useEffect(() => {
    let t = 0;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      t = window.setTimeout(() => setIdle(true), 2600);
    };
    wake();
    window.addEventListener("mousemove", wake);
    window.addEventListener("keydown", wake);
    window.addEventListener("pointerdown", wake);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("pointerdown", wake);
    };
  }, []);

  const ctx = useMemo(() => ({ step, setStep, goTo }), [step, goTo]);
  const hideBar = full && idle;
  const Slide = slide.Component;
  const part = PARTS[slide.part];

  return (
    <div className={`flex h-full w-full flex-col bg-[#050506] ${laser ? "cursor-none" : ""}`}>
      {/* ------------ stage area ------------ */}
      <div ref={areaRef} className={`relative flex min-h-0 flex-1 items-center justify-center ${full ? "p-0" : "p-3 pb-1"}`}>
        <div style={{ width: W * scale, height: H * scale }} className="relative shrink-0">
          <div
            ref={stageRef}
            style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}
            className={`absolute left-0 top-0 overflow-hidden bg-coal-2 ${full ? "" : "rounded-2xl shadow-[0_30px_100px_rgba(0,0,0,0.7)] ring-1 ring-white/10"}`}
            onPointerMove={(e) => {
              if (!laser || !stageRef.current) return;
              const r = stageRef.current.getBoundingClientRect();
              setLaserPos({ x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale });
            }}
          >
            {/* nền chung */}
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black,transparent)]" />

            <AnimatePresence initial={false} custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d * 110, opacity: 0, scale: 0.97 }),
                  center: { x: 0, opacity: 1, scale: 1 },
                  exit: (d: number) => ({ x: -d * 110, opacity: 0, scale: 0.97 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <DeckCtx.Provider value={ctx}>
                  <Slide />
                </DeckCtx.Provider>
              </motion.div>
            </AnimatePresence>

            {/* footer của slide */}
            {index > 0 && (
              <div
                className="pointer-events-none absolute bottom-3.5 left-14 right-14 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]"
                style={{ color: slide.light ? "rgba(10,10,12,0.55)" : "rgba(255,255,255,0.3)" }}
              >
                <span className="flex items-center gap-2">
                  <Zap size={12} /> Pin khô · Hóa học 12
                </span>
                <span>{part.name}</span>
                <span>
                  {index + 1} / {SLIDES.length}
                </span>
              </div>
            )}

            {/* laser */}
            {laser && (
              <div
                className="pointer-events-none absolute z-50 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500"
                style={{ left: laserPos.x, top: laserPos.y, boxShadow: "0 0 18px 8px rgba(255,40,40,0.65), 0 0 50px 18px rgba(255,40,40,0.3)" }}
              />
            )}
          </div>

        </div>
      </div>

      {/* ------------ speaker notes ------------ */}
      {notes && (
        <div className="mx-3 mb-1 shrink-0 rounded-xl border border-white/10 bg-coal-2 px-5 py-3">
          <div className="tag mb-1 flex items-center gap-2 text-[10px] text-volt">
            <StickyNote size={12} /> Ghi chú thuyết trình · slide {index + 1}
          </div>
          <p className="max-h-[88px] overflow-y-auto text-[14px] leading-relaxed text-white/80">{slide.notes}</p>
        </div>
      )}

      {/* ------------ control bar ------------ */}
      <div
        className={`z-30 shrink-0 transition-opacity duration-300 ${full ? "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-8" : ""} ${hideBar ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <div className="mx-3 mb-1 h-[3px] overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full bg-gradient-to-r from-volt-soft to-volt" animate={{ width: `${((index + (maxStep ? step / (maxStep + 1) : 0)) / (SLIDES.length - 1)) * 100}%` }} transition={{ duration: 0.4 }} />
        </div>
        <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-1">
          <div className="flex min-w-0 items-center gap-1">
            <div className="mr-1 flex items-center gap-2 pr-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-volt text-coal">
                <Zap size={16} strokeWidth={2.6} />
              </span>
              <span className="hidden max-w-[240px] truncate text-[14px] font-bold text-white/85 lg:block">{slide.title}</span>
            </div>
            <Clock />
          </div>

          <div className="flex items-center gap-2">
            <IconBtn onClick={prev} title="Lùi (←)">
              <ChevronLeft size={22} />
            </IconBtn>
            <button onClick={() => setOverview(true)} className="min-w-[110px] rounded-xl px-3 py-1.5 text-center transition hover:bg-white/10" title="Tổng quan (G)">
              <span className="font-mono text-[16px] font-bold text-white">
                {index + 1}
                <span className="text-white/40"> / {SLIDES.length}</span>
              </span>
              {maxStep > 0 && (
                <span className="mt-0.5 flex justify-center gap-1">
                  {Array.from({ length: maxStep + 1 }).map((_, i) => (
                    <span key={i} className={`h-1.5 rounded-full transition-all ${i === step ? "w-4 bg-volt" : i < step ? "w-1.5 bg-volt/60" : "w-1.5 bg-white/25"}`} />
                  ))}
                </span>
              )}
            </button>
            <IconBtn onClick={next} title="Tiếp (→)">
              <ChevronRight size={22} />
            </IconBtn>
          </div>

          <div className="flex items-center gap-1">
            <IconBtn active={notes} onClick={() => setNotes(!notes)} title="Ghi chú thuyết trình (N)">
              <StickyNote size={19} />
            </IconBtn>
            <IconBtn active={laser} onClick={() => setLaser(!laser)} title="Con trỏ laser (L)">
              <Crosshair size={19} />
            </IconBtn>
            <IconBtn onClick={() => setOverview(true)} title="Tổng quan slide (G)">
              <LayoutGrid size={19} />
            </IconBtn>
            <IconBtn onClick={toggleFull} title="Toàn màn hình (F)">
              {full ? <Minimize size={19} /> : <Maximize size={19} />}
            </IconBtn>
          </div>
        </div>
      </div>

      {/* ------------ overview ------------ */}
      <AnimatePresence>
        {overview && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-50 overflow-y-auto bg-coal/95 backdrop-blur-xl" onClick={() => setOverview(false)}>
            <div className="mx-auto max-w-[1180px] px-8 py-8" onClick={(e) => e.stopPropagation()}>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="tag text-[11px] text-volt">Tổng quan</div>
                  <h2 className="text-[28px] font-extrabold">{SLIDES.length} slide · chọn một slide để nhảy tới</h2>
                </div>
                <button onClick={() => setOverview(false)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white/80 transition hover:border-volt hover:text-volt">
                  <X size={22} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {SLIDES.map((s, i) => {
                  const p = PARTS[s.part];
                  const cur = i === index;
                  return (
                    <motion.button
                      key={s.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.02 }}
                      onClick={() => go(i, 0)}
                      className={`group relative flex aspect-video flex-col justify-between overflow-hidden rounded-xl border-2 p-3.5 text-left transition hover:-translate-y-1 ${cur ? "border-volt shadow-[0_0_30px_rgba(255,214,10,0.3)]" : "border-white/10 hover:border-white/40"}`}
                      style={{ background: s.light ? "#ffd60a" : "linear-gradient(160deg,#17171b,#0d0d10)" }}
                    >
                      <div className="flex items-start justify-between">
                        <span className="font-mono text-[28px] font-black leading-none" style={{ color: s.light ? "rgba(10,10,12,0.35)" : `${p.color}` }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {s.steps ? (
                          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/60" style={s.light ? { color: "#0a0a0c" } : undefined}>
                            {s.steps + 1} bước
                          </span>
                        ) : null}
                      </div>
                      <div>
                        <div className="tag text-[9.5px]" style={{ color: s.light ? "rgba(10,10,12,0.6)" : p.color }}>
                          {p.name}
                        </div>
                        <div className="mt-0.5 text-[15px] font-bold leading-snug" style={{ color: s.light ? "#0a0a0c" : "#fff" }}>
                          {s.title}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
