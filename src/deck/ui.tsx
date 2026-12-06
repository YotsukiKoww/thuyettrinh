import { motion } from "framer-motion";
import type { ReactNode } from "react";

export type Accent = "volt" | "ion";

const CHIP: Record<Accent, string> = {
  volt: "border-volt/35 bg-volt/10 text-volt",
  ion: "border-ion/35 bg-ion/10 text-ion",
};

export function Pop({
  children,
  delay = 0,
  y = 22,
  x = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Khung chuẩn của một slide nội dung (1280×720). */
export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`absolute inset-0 flex flex-col px-14 pb-12 pt-9 ${className}`}>{children}</div>;
}

export function Header({
  tag,
  title,
  sub,
  accent = "volt",
}: {
  tag: string;
  title: string;
  sub?: string;
  accent?: Accent;
}) {
  return (
    <div className="shrink-0">
      <Pop>
        <span className={`tag inline-block rounded-full border px-3.5 py-1.5 text-[12px] ${CHIP[accent]}`}>{tag}</span>
      </Pop>
      <Pop delay={0.06}>
        <h2 className="mt-3 text-[42px] font-extrabold leading-[1.08] tracking-tight">{title}</h2>
      </Pop>
      {sub && (
        <Pop delay={0.12}>
          <p className="mt-2 max-w-[960px] text-[19px] leading-snug text-white/70">{sub}</p>
        </Pop>
      )}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-white/20 bg-white/8 px-2 py-1 font-mono text-[12px] font-semibold text-white/80">
      {children}
    </kbd>
  );
}

/** Nút chọn dạng "pill" dùng trong nhiều slide. */
export function Pill({
  active,
  onClick,
  children,
  accent = "volt",
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  accent?: Accent;
}) {
  const on = accent === "volt" ? "bg-volt text-coal shadow-[0_0_24px_rgba(255,214,10,0.35)]" : "bg-ion text-coal shadow-[0_0_24px_rgba(110,231,240,0.35)]";
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 text-[16px] font-bold transition ${
        active ? on : "border border-white/20 text-white/75 hover:border-white/50 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
