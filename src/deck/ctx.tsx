import { createContext, useContext, useEffect, useState } from "react";

export interface DeckCtxValue {
  step: number;
  setStep: (n: number) => void;
  goTo: (id: string) => void;
}

export const DeckCtx = createContext<DeckCtxValue>({
  step: 0,
  setStep: () => {},
  goTo: () => {},
});

export const useDeck = () => useContext(DeckCtx);

/** useState lưu vào localStorage (để tên nhóm xuất hiện lại ở slide cuối). */
export function useStored(key: string, initial = ""): [string, (v: string) => void] {
  const [v, setV] = useState<string>(() => {
    try {
      return localStorage.getItem(key) ?? initial;
    } catch {
      return initial;
    }
  });
  const set = (val: string) => {
    setV(val);
    try {
      localStorage.setItem(key, val);
    } catch {
      /* ignore */
    }
  };
  return [v, set];
}

/** Tự chạy qua các bước 0..max của slide. */
export function useAutoplay(max: number, ms = 2400) {
  const { step, setStep } = useDeck();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (step >= max) setPlaying(false);
      else setStep(step + 1);
    }, ms);
    return () => window.clearTimeout(t);
  }, [playing, step, max, ms, setStep]);

  const toggle = () => {
    if (!playing && step >= max) setStep(0);
    setPlaying((p) => !p);
  };
  return { playing, toggle };
}
