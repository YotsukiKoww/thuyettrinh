import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Recycle, Flame, BatteryWarning, Check, X, RotateCcw, Award, ArrowRight, Heart, MessageCircleQuestion } from "lucide-react";
import { Header, Page, Pop } from "../ui";
import { useDeck, useStored } from "../ctx";
import { QUIZ } from "../../data";

/* ------------------------------------------------------------------ */
/*  16. ƯU – NHƯỢC ĐIỂM                                                 */
/* ------------------------------------------------------------------ */

const CARDS = [
  { tone: "good", front: "Rẻ & phổ biến", back: "Zn và MnO₂ dồi dào, rẻ. Cặp Zn (−0,76 V) và MnO₂ (≈ +0,74 V) đã đủ chênh lệch để cho ≈ 1,5 V." },
  { tone: "good", front: "Không đổ, không rỉ", back: "Chất điện li NH₄Cl, ZnCl₂ được trộn thành hồ đặc — pin dùng được ở mọi tư thế, mang đi mọi nơi." },
  { tone: "good", front: "Điện áp ≈ 1,5 V ổn định", back: "E°pin = E(+) − E(−) = 0,74 − (−0,76) ≈ 1,5 V. Ghép nối tiếp 2 pin cho 3 V, 4 pin cho 6 V…" },
  { tone: "bad", front: "Chỉ dùng một lần", back: "Phản ứng một chiều: Zn tan thành Zn²⁺, MnO₂ thành Mn₂O₃ — sạc điện không khôi phục được → pin sơ cấp." },
  { tone: "bad", front: "Yếu dần, tự phóng điện", back: "NH₄⁺ có tính axit vẫn ăn mòn kẽm kể cả khi không dùng: Zn + 2NH₄⁺ → Zn²⁺ + 2NH₃ + H₂." },
  { tone: "bad", front: "Rò rỉ, gây ô nhiễm", back: "Vỏ kẽm bị hòa tan đến thủng → hồ điện li chảy ra, kim loại nặng ngấm vào đất, nước nếu vứt bừa bãi." },
] as const;

function Flip({ c, i }: { c: (typeof CARDS)[number]; i: number }) {
  const [on, setOn] = useState(false);
  const good = c.tone === "good";
  const col = good ? "#4ade80" : "#fb7185";
  return (
    <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08 }} style={{ perspective: 900 }} className="h-full">
      <motion.button onClick={() => setOn(!on)} animate={{ rotateY: on ? 180 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 15 }} className="relative h-full w-full cursor-pointer text-left outline-none" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border-2 p-5" style={{ backfaceVisibility: "hidden", borderColor: `${col}55`, background: `${col}0f` }}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: `${col}25`, color: col }}>
            {good ? <Check size={20} strokeWidth={3} /> : <X size={20} strokeWidth={3} />}
          </span>
          <div>
            <div className="text-[23px] font-extrabold leading-tight">{c.front}</div>
            <div className="mt-1 text-[13px] font-semibold" style={{ color: col }}>Bấm để lật — vì sao?</div>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center rounded-2xl border-2 p-5" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderColor: col, background: `${col}1c` }}>
          <p className="text-[16.5px] leading-snug text-white/90">{c.back}</p>
        </div>
      </motion.button>
    </motion.div>
  );
}

export function SlideProsCons() {
  return (
    <Page>
      <Header tag="Đánh giá · Giải thích bằng hóa học" title="Ưu – nhược điểm của pin khô" sub="Bấm vào từng thẻ để lật xem lời giải thích từ phản ứng và thế điện cực." />

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-3 grid-rows-[1fr_1fr] gap-4">
        {CARDS.map((c, i) => (
          <Flip key={c.front} c={c} i={i} />
        ))}
      </div>

      <Pop delay={0.7} className="mt-4 grid grid-cols-3 gap-4">
        {[
          { icon: <Recycle size={22} />, t: "Thu gom pin cũ để tái chế", c: "text-emerald-300 border-emerald-400/30 bg-emerald-400/8" },
          { icon: <Flame size={22} />, t: "Không đốt pin", c: "text-orange-300 border-orange-400/30 bg-orange-400/8" },
          { icon: <BatteryWarning size={22} />, t: "Không sạc pin khô", c: "text-rose-300 border-rose-400/30 bg-rose-400/8" },
        ].map((e) => (
          <div key={e.t} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-[17px] font-bold ${e.c}`}>
            {e.icon}
            {e.t}
          </div>
        ))}
      </Pop>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  17. QUIZ                                                            */
/* ------------------------------------------------------------------ */

function verdict(score: number, total: number) {
  if (score === total) return { t: "Tuyệt đối! Pin kiến thức đầy 100%.", c: "#ffd60a" };
  if (score >= total * 0.7) return { t: "Rất tốt — chỉ cần “sạc” thêm chút nữa!", c: "#4ade80" };
  if (score >= total * 0.4) return { t: "Khá ổn! Hãy xem lại Phần II.", c: "#6ee7f0" };
  return { t: "Pin yếu rồi… quay lại đọc lại bài nhé!", c: "#fb7185" };
}

export function SlideQuiz() {
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>(QUIZ.map(() => null));
  const done = idx >= QUIZ.length;
  const score = picks.reduce<number>((a, p, i) => (p === QUIZ[i]?.answer ? a + 1 : a), 0);
  const R = 62;
  const C = 2 * Math.PI * R;

  const restart = () => {
    setIdx(0);
    setPicks(QUIZ.map(() => null));
  };

  return (
    <Page>
      <Header tag="Luyện tập" title="Quiz — pin kiến thức của bạn còn bao nhiêu %?" />

      <div className="mt-3 flex items-center gap-2.5">
        {QUIZ.map((_, i) => {
          const p = picks[i];
          const ok = p === QUIZ[i].answer;
          return (
            <span
              key={i}
              className={`h-3 flex-1 rounded-full transition-all ${p === null ? (i === idx ? "bg-volt" : "bg-white/12") : ok ? "bg-emerald-400" : "bg-rose-400"}`}
            />
          );
        })}
        <span className="ml-2 font-mono text-[15px] font-bold text-volt">{Math.min(idx + 1, QUIZ.length)}/{QUIZ.length}</span>
      </div>

      <div className="mt-4 min-h-0 flex-1">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={idx} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.28 }} className="grid h-full grid-cols-[1fr_380px] gap-5">
              {(() => {
                const q = QUIZ[idx];
                const picked = picks[idx];
                const answered = picked !== null;
                return (
                  <>
                    <div className="flex flex-col">
                      <h3 className="text-[27px] font-extrabold leading-snug">
                        <span className="mr-3 font-mono text-[16px] text-volt">CÂU {idx + 1}</span>
                        {q.q}
                      </h3>
                      <div className="mt-4 grid flex-1 grid-cols-1 gap-2.5">
                        {q.options.map((o, oi) => {
                          const right = oi === q.answer;
                          let cls = "border-white/15 bg-white/4 hover:border-volt/60 hover:bg-volt/8";
                          if (answered) cls = right ? "border-emerald-400/70 bg-emerald-400/12" : oi === picked ? "border-rose-400/70 bg-rose-400/12" : "border-white/8 opacity-40";
                          return (
                            <button
                              key={oi}
                              disabled={answered}
                              onClick={() => setPicks((p) => p.map((v, i) => (i === idx ? oi : v)))}
                              className={`flex items-center gap-4 rounded-xl border-2 px-4 py-2.5 text-left text-[18px] font-semibold leading-snug transition ${cls}`}
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 font-mono text-[15px] font-bold">{"ABCD"[oi]}</span>
                              <span className="flex-1">{o}</span>
                              {answered && right && <Check className="shrink-0 text-emerald-300" size={24} strokeWidth={3} />}
                              {answered && !right && oi === picked && <X className="shrink-0 text-rose-300" size={24} strokeWidth={3} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="panel flex flex-col p-5">
                      {answered ? (
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex h-full flex-col">
                          <div className={`flex items-center gap-2 text-[22px] font-extrabold ${picked === q.answer ? "text-emerald-300" : "text-rose-300"}`}>
                            {picked === q.answer ? <Check size={26} strokeWidth={3} /> : <X size={26} strokeWidth={3} />}
                            {picked === q.answer ? "Chính xác!" : "Chưa đúng"}
                          </div>
                          <div className="tag mt-4 text-[11px] text-ion">Giải thích</div>
                          <p className="mt-1.5 text-[17px] leading-relaxed text-white/85">{q.explain}</p>
                          <button onClick={() => setIdx(idx + 1)} className="mt-auto flex items-center justify-center gap-2 rounded-full bg-volt py-3 text-[17px] font-bold text-coal shadow-[0_0_26px_rgba(255,214,10,0.35)] transition hover:bg-volt-soft">
                            {idx === QUIZ.length - 1 ? "Xem kết quả" : "Câu tiếp theo"} <ArrowRight size={18} strokeWidth={2.8} />
                          </button>
                        </motion.div>
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center text-center text-white/45">
                          <div className="font-mono text-[60px] font-black text-white/15">?</div>
                          <div className="text-[16px]">Chọn một đáp án để xem giải thích</div>
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 90, damping: 16 }} className="panel flex h-full items-center justify-center gap-12 px-12">
              <div className="relative">
                <svg viewBox="0 0 150 150" className="h-[230px] w-[230px]">
                  <circle cx="75" cy="75" r={R} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="12" />
                  <circle cx="75" cy="75" r={R} fill="none" stroke={verdict(score, QUIZ.length).c} strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / QUIZ.length)} transform="rotate(-90 75 75)" style={{ transition: "stroke-dashoffset 1.2s ease" }} />
                  <text x="75" y="82" textAnchor="middle" fontSize="42" fontWeight="900" fill="#fff" fontFamily="IBM Plex Mono, monospace">{score}/{QUIZ.length}</text>
                  <text x="75" y="106" textAnchor="middle" fontSize="13" fill="#ffffff88" fontFamily="IBM Plex Mono, monospace">câu đúng</text>
                </svg>
                <Award size={34} className="absolute -right-1 -top-1 text-volt" />
              </div>
              <div className="max-w-[460px]">
                <div className="tag text-[12px] text-white/50">Kết quả</div>
                <p className="mt-1 text-[34px] font-extrabold leading-tight" style={{ color: verdict(score, QUIZ.length).c }}>{verdict(score, QUIZ.length).t}</p>
                <p className="mt-3 text-[18px] text-white/65">Pin kiến thức còn {Math.round((score / QUIZ.length) * 100)}% năng lượng.</p>
                <button onClick={restart} className="mt-6 flex items-center gap-2.5 rounded-full bg-volt px-7 py-3.5 text-[17px] font-bold text-coal shadow-[0_0_28px_rgba(255,214,10,0.35)] transition hover:bg-volt-soft">
                  <RotateCcw size={18} strokeWidth={2.6} /> Làm lại
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Page>
  );
}

/* ------------------------------------------------------------------ */
/*  18. TỔNG KẾT                                                        */
/* ------------------------------------------------------------------ */

const TAKE = [
  { n: "1", t: "Pin khô là nguồn điện hóa học sơ cấp", d: "Biến hóa năng thành điện năng nhờ phản ứng oxi hóa – khử tự phát; dùng một lần." },
  { n: "2", t: "Thế điện cực chuẩn là “thước đo”", d: "E° đo so với SHE (0,00 V). E° càng âm → dạng khử càng dễ nhường electron." },
  { n: "3", t: "Quy tắc xác định cực", d: "E° nhỏ → cực âm (oxi hóa); E° lớn → cực dương (khử). E°pin = E°(+) − E°(−)." },
  { n: "4", t: "Pin khô: Zn (−0,76 V) | MnO₂ (≈ +0,74 V)", d: "Sức điện động ≈ 1,5 V. Zn tan dần nên pin yếu đi và không sạc lại được." },
];

export function SlideSummary() {
  const { step, setStep } = useDeck();
  const [team, setTeam] = useStored("pk-team");
  const [cls] = useStored("pk-class");

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -left-20 -top-20 h-[460px] w-[460px] rounded-full bg-volt/12 blur-[130px]" />
      <div className="absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-ion/10 blur-[130px]" />
      <div className="relative grid h-full grid-cols-[420px_1fr] gap-10 px-14 pb-12 pt-9">
        <div className="flex flex-col justify-center">
          <Pop>
            <span className="tag rounded-full border border-volt/35 bg-volt/10 px-3.5 py-1.5 text-[12px] text-volt">Tổng kết</span>
          </Pop>
          <Pop delay={0.1} y={40}>
            <h2 className="mt-5 text-[84px] font-black leading-[0.92] tracking-tight">
              <span className="text-stroke">Cảm</span>
              <br />
              <span className="glow-volt text-volt">ơn!</span>
            </h2>
          </Pop>
          <Pop delay={0.25}>
            <p className="mt-5 flex items-center gap-2 text-[20px] text-white/75">
              <Heart size={20} className="fill-rose-400 text-rose-400" /> Cảm ơn thầy/cô và các bạn đã lắng nghe
            </p>
          </Pop>
          <Pop delay={0.35} className="mt-7">
            <div className="tag text-[10px] text-white/45">Nhóm thuyết trình</div>
            <input
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              placeholder="Nhập tên nhóm…"
              className="mt-1 w-full border-b-2 border-white/25 bg-transparent px-1 py-2 text-[24px] font-bold text-white outline-none transition placeholder:font-normal placeholder:text-white/30 focus:border-volt"
            />
            {cls && <div className="mt-1.5 px-1 font-mono text-[16px] text-white/55">Lớp {cls}</div>}
          </Pop>
          <Pop delay={0.45} className="mt-7">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-ion/40 bg-ion/10 px-5 py-2.5 text-[17px] font-bold text-ion">
              <MessageCircleQuestion size={20} /> Phần hỏi & đáp
            </span>
          </Pop>
        </div>

        <div className="flex flex-col justify-center gap-3.5">
          {TAKE.map((t, i) => {
            const on = step === i + 1;
            return (
              <motion.button
                key={t.n}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: step === 0 || on ? 1 : 0.5, x: 0, scale: on ? 1.02 : 1 }}
                transition={{ delay: step === 0 ? 0.2 + i * 0.1 : 0, duration: 0.4 }}
                onClick={() => setStep(on ? 0 : i + 1)}
                className={`flex items-start gap-5 rounded-2xl border-2 p-5 text-left transition ${on ? "border-volt bg-volt/10 shadow-[0_0_40px_rgba(255,214,10,0.18)]" : "border-white/10 bg-white/4 hover:border-white/30"}`}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-[24px] font-black ${on ? "bg-volt text-coal" : "bg-volt/15 text-volt"}`}>{t.n}</span>
                <div>
                  <div className="text-[23px] font-extrabold leading-tight">{t.t}</div>
                  <div className="mt-1 text-[17px] leading-snug text-white/70">{t.d}</div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
