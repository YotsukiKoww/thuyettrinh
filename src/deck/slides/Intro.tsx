import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Zap,
  MousePointerClick,
  ArrowRight,
  Tv,
  Clock,
  Flashlight,
  Gamepad2,
  Mouse,
  Radio,
  CheckCircle2,
  XCircle,
  FlaskConical,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import BatteryArt from "../BatteryArt";
import { Header, Kbd, Page, Pop } from "../ui";
import { useDeck, useStored } from "../ctx";
import { DEVICES } from "../../data";

/* ------------------------------------------------------------------ */
/*  1. TIÊU ĐỀ                                                         */
/* ------------------------------------------------------------------ */

function Burst() {
  return (
    <>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="pointer-events-none absolute left-1/2 top-[8%] text-volt"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1.1, rotate: 0 }}
            animate={{ x: Math.cos(a) * 190, y: Math.sin(a) * 190, opacity: 0, scale: 0.3, rotate: 200 }}
            transition={{ duration: 0.95, ease: "easeOut" }}
          >
            <Zap size={28} className="fill-volt" />
          </motion.span>
        );
      })}
    </>
  );
}

export function SlideTitle() {
  const [team, setTeam] = useStored("pk-team");
  const [cls, setCls] = useStored("pk-class");
  const [bursts, setBursts] = useState<number[]>([]);
  const [count, setCount] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 110, damping: 14 });
  const rotX = useSpring(useTransform(my, [-1, 1], [12, -12]), { stiffness: 110, damping: 14 });

  const fire = () => {
    const id = Date.now() + Math.random();
    setBursts((b) => [...b, id]);
    setCount((c) => c + 1);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1000);
  };

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_72%_45%,black,transparent)]" />
      <div className="absolute -right-24 -top-10 h-[560px] w-[560px] rounded-full bg-volt/15 blur-[140px]" />
      <div className="absolute -bottom-20 -left-20 h-[380px] w-[380px] rounded-full bg-ion/10 blur-[120px]" />

      <div className="relative grid h-full grid-cols-[1fr_430px] items-center gap-4 px-16 pb-6 pt-4">
        <div>
          <Pop>
            <span className="tag inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[12px] text-white/80">
              <FlaskConical size={15} className="text-volt" />
              Hóa học 12 · Thế điện cực và nguồn điện hóa học
            </span>
          </Pop>

          <Pop delay={0.1} y={50}>
            <h1 className="mt-7 text-[118px] font-black leading-[0.92] tracking-tight">
              <span className="text-stroke">PIN</span> <span className="glow-volt text-volt">KHÔ</span>
            </h1>
          </Pop>

          <Pop delay={0.25}>
            <p className="mt-5 max-w-[640px] text-[24px] font-medium leading-snug text-white/80">
              Cấu tạo, nguyên lý hoạt động — và vì sao nó cho ra{" "}
              <span className="text-volt">1,5 V</span>, giải thích bằng{" "}
              <span className="text-ion">thế điện cực</span>.
            </p>
          </Pop>

          <Pop delay={0.38} className="mt-9 flex items-end gap-6">
            <label className="block">
              <span className="tag mb-1 block text-[10px] text-white/45">Nhóm thuyết trình</span>
              <input
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="Nhập tên nhóm / người trình bày…"
                className="w-[360px] border-b-2 border-white/25 bg-transparent px-1 py-2 text-[20px] font-semibold text-white outline-none transition placeholder:font-normal placeholder:text-white/35 focus:border-volt"
              />
            </label>
            <label className="block">
              <span className="tag mb-1 block text-[10px] text-white/45">Lớp</span>
              <input
                value={cls}
                onChange={(e) => setCls(e.target.value)}
                placeholder="12A…"
                className="w-[110px] border-b-2 border-white/25 bg-transparent px-1 py-2 text-[20px] font-semibold text-white outline-none transition placeholder:font-normal placeholder:text-white/35 focus:border-volt"
              />
            </label>
          </Pop>

          <Pop delay={0.5} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/55">
            <span className="flex items-center gap-2"><Kbd>←</Kbd><Kbd>→</Kbd> chuyển slide / bước</span>
            <span className="flex items-center gap-2"><Kbd>F</Kbd> toàn màn hình</span>
            <span className="flex items-center gap-2"><Kbd>G</Kbd> tổng quan</span>
            <span className="flex items-center gap-2"><Kbd>N</Kbd> ghi chú</span>
            <span className="flex items-center gap-2"><Kbd>L</Kbd> laser</span>
          </Pop>
        </div>

        <div
          className="relative flex h-full items-center justify-center"
          style={{ perspective: 900 }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
            my.set(((e.clientY - r.top) / r.height) * 2 - 1);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          <motion.button
            onClick={fire}
            style={{ rotateX: rotX, rotateY: rotY }}
            whileTap={{ scale: 0.96 }}
            className="relative cursor-pointer outline-none"
            aria-label="Bấm vào pin"
          >
            <div className="animate-floaty">
              <BatteryArt className="h-[560px] w-auto" />
            </div>
            {bursts.map((id) => (
              <Burst key={id} />
            ))}
          </motion.button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-4 py-2 text-[13px] font-semibold text-volt">
            <MousePointerClick size={15} />
            {count === 0 ? "Bấm vào pin!" : `⚡ ${count} lần phóng điện`}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. MỤC LỤC                                                          */
/* ------------------------------------------------------------------ */

const PART1 = [
  { id: "dinh-nghia", t: "Pin khô là gì?", s: "Khác pin “ướt” ở đâu" },
  { id: "lich-su", t: "Lịch sử ra đời", s: "Từ Volta đến Gassner" },
  { id: "cau-tao", t: "Cấu tạo bên trong", s: "5 bộ phận lồng nhau" },
  { id: "loai-pin", t: "Các loại pin khô", s: "Kẽm–cacbon, kiềm, nút áo…" },
];

const PART2 = [
  { id: "nguon-dien", t: "Nguồn điện hóa học" },
  { id: "the-dien-cuc", t: "Thế điện cực từ đâu ra?" },
  { id: "she", t: "Điện cực hydrogen chuẩn" },
  { id: "day-dien-hoa", t: "Dãy thế điện cực & sức điện động" },
  { id: "galvani", t: "Pin Galvani & quy tắc xác định cực" },
  { id: "giai-thich", t: "Giải thích pin khô" },
  { id: "can-dan", t: "Vì sao pin yếu dần?" },
];

export function SlideAgenda() {
  const { goTo } = useDeck();
  return (
    <Page>
      <Header tag="Nội dung bài thuyết trình" title="Hôm nay chúng ta sẽ đi qua…" sub="Bấm vào bất kỳ mục nào để nhảy thẳng tới slide đó." />

      <div className="mt-6 grid min-h-0 flex-1 grid-cols-[420px_1fr] gap-6">
        <Pop delay={0.15} className="panel flex flex-col p-6">
          <div className="mb-3 flex items-baseline gap-3">
            <span className="font-mono text-[44px] font-black leading-none text-volt">I</span>
            <span className="text-[22px] font-extrabold">Làm quen với pin khô</span>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2">
            {PART1.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(p.id)}
                className="group flex items-center gap-4 rounded-xl border border-transparent px-3 py-2.5 text-left transition hover:border-volt/40 hover:bg-volt/8"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-volt/15 font-mono text-[15px] font-bold text-volt">{i + 1}</span>
                <span className="flex-1">
                  <span className="block text-[19px] font-bold leading-tight">{p.t}</span>
                  <span className="block text-[14px] text-white/55">{p.s}</span>
                </span>
                <ArrowRight size={18} className="text-white/30 transition group-hover:translate-x-1 group-hover:text-volt" />
              </button>
            ))}
          </div>
        </Pop>

        <Pop delay={0.25} className="panel border-ion/25 flex flex-col p-6">
          <div className="mb-3 flex items-baseline gap-3">
            <span className="font-mono text-[44px] font-black leading-none text-ion">II</span>
            <span className="text-[22px] font-extrabold">Giải thích bằng thế điện cực &amp; nguồn điện hóa học</span>
          </div>
          <div className="grid flex-1 grid-cols-2 content-between gap-x-3 gap-y-1.5">
            {PART2.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(p.id)}
                className="group flex items-center gap-3.5 rounded-xl border border-transparent px-3 py-2.5 text-left transition hover:border-ion/40 hover:bg-ion/8"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ion/15 font-mono text-[15px] font-bold text-ion">{i + 1}</span>
                <span className="flex-1 text-[18px] font-bold leading-tight">{p.t}</span>
              </button>
            ))}
            <div className="flex items-center gap-3.5 rounded-xl border border-dashed border-white/20 px-3 py-2.5">
              {[
                ["uu-nhuoc", "Ưu – nhược"],
                ["quiz", "Quiz"],
                ["tong-ket", "Tổng kết"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => goTo(id)}
                  className="rounded-full bg-white/8 px-3 py-1.5 text-[14px] font-semibold text-white/75 transition hover:bg-volt hover:text-coal"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Pop>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  3. KHỞI ĐỘNG                                                        */
/* ------------------------------------------------------------------ */

const ICONS: LucideIcon[] = [Tv, Clock, Flashlight, Gamepad2, Mouse, Radio];

const OPTS = [
  "Nhà sản xuất tự quy định con số 1,5 V",
  "Do chênh lệch thế điện cực giữa hai điện cực của pin",
  "Do kích thước vỏ pin AA quyết định",
];

export function SlideHook() {
  const [sel, setSel] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const d = DEVICES[sel];
  const Icon = ICONS[sel];

  return (
    <Page>
      <Header tag="Mở đầu · Khởi động" title="Pin khô quanh ta — nó hoạt động ra sao?" sub="Chạm vào từng thiết bị, rồi trả lời câu hỏi bên phải." />

      <div className="mt-6 grid min-h-0 flex-1 grid-cols-[640px_1fr] gap-7">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            {DEVICES.map((dv, i) => {
              const I = ICONS[i];
              const on = i === sel;
              return (
                <motion.button
                  key={dv.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                  onClick={() => setSel(i)}
                  className={`flex h-[128px] flex-col items-center justify-center gap-3 rounded-2xl border-2 transition ${
                    on ? "border-volt bg-volt/12 shadow-[0_0_30px_rgba(255,214,10,0.2)]" : "border-white/10 bg-white/4 hover:border-white/30"
                  }`}
                >
                  <I size={40} className={on ? "text-volt" : "text-white/70"} strokeWidth={1.7} />
                  <span className={`text-[16px] font-bold ${on ? "text-volt" : "text-white/80"}`}>{dv.name}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.div key={sel} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="panel flex items-center gap-5 p-5">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-volt/15 text-volt">
              <Icon size={34} />
            </span>
            <div>
              <div className="text-[22px] font-extrabold">{d.name}</div>
              <div className="mt-1 text-[17px] text-white/70">
                Cần <b className="text-volt">{d.need}</b> · {d.kind}
              </div>
              <div className="mt-1 text-[15px] text-white/50">Sức điện động mỗi pin: ≈ 1,5 V</div>
            </div>
          </motion.div>
        </div>

        <Pop delay={0.3} className="panel border-volt/30 flex flex-col p-7">
          <div className="tag text-[12px] text-volt">Câu hỏi nhỏ</div>
          <h3 className="mt-2 text-[28px] font-extrabold leading-tight">Vì sao hầu hết pin AA, AAA đều ghi “1,5 V”?</h3>

          <div className="mt-5 flex flex-col gap-3">
            {OPTS.map((o, i) => {
              const done = pick !== null;
              const right = i === 1;
              let cls = "border-white/15 bg-white/4 hover:border-volt/60 hover:bg-volt/8";
              if (done) cls = right ? "border-emerald-400/60 bg-emerald-400/12" : i === pick ? "border-rose-400/60 bg-rose-400/12" : "border-white/8 opacity-45";
              return (
                <button
                  key={o}
                  disabled={done}
                  onClick={() => setPick(i)}
                  className={`flex items-center gap-4 rounded-xl border-2 px-4 py-3.5 text-left text-[18px] font-semibold leading-snug transition ${cls}`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/10 font-mono text-[14px] font-bold">{"ABC"[i]}</span>
                  <span className="flex-1">{o}</span>
                  {done && right && <CheckCircle2 className="text-emerald-300" size={24} />}
                  {done && !right && i === pick && <XCircle className="text-rose-300" size={24} />}
                </button>
              );
            })}
          </div>

          {pick !== null && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-xl border border-ion/30 bg-ion/8 p-4">
              <div className="text-[17px] leading-relaxed text-white/85">
                Đáp án <b className="text-emerald-300">B</b>. Sức điện động của pin = E(cực +) − E(cực −): kẽm
                <b className="text-ion"> (−0,76 V)</b> ghép với MnO₂ <b className="text-volt">(≈ +0,74 V)</b> cho ≈ 1,5 V.
              </div>
              <div className="mt-2 text-[15px] text-white/55">→ Phần II của bài sẽ chứng minh điều này từng bước.</div>
            </motion.div>
          )}
        </Pop>
      </div>
    </Page>
  );
}
