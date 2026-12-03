"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type StoryTone = "ink" | "red" | "ivory";

type StoryMotionValue = {
  tone: StoryTone;
  beat: number;
  setTone: (tone: StoryTone) => void;
  pulse: () => void;
};

const StoryMotionContext = createContext<StoryMotionValue | null>(null);

export function StoryMotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [tone, setToneState] = useState<StoryTone>("ink");
  const [beat, setBeat] = useState(0);
  const setTone = useCallback((next: StoryTone) => setToneState(next), []);
  const pulse = useCallback(() => setBeat((value) => value + 1), []);

  useEffect(() => {
    if (pathname !== "/") setToneState("ink");
  }, [pathname]);

  const value = useMemo(
    () => ({ tone, beat, setTone, pulse }),
    [tone, beat, setTone, pulse],
  );

  return <StoryMotionContext.Provider value={value}>{children}</StoryMotionContext.Provider>;
}

export function useStoryMotion() {
  const value = useContext(StoryMotionContext);
  if (!value) throw new Error("useStoryMotion must be used inside StoryMotionProvider");
  return value;
}
