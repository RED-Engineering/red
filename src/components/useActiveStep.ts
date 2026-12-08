"use client";

import type { MotionValue } from "motion/react";
import { useCallback, useSyncExternalStore } from "react";

export function useActiveStep(progress: MotionValue<number>, count: number) {
  const subscribe = useCallback((notify: () => void) => progress.on("change", notify), [progress]);
  const read = () => Math.min(count - 1, Math.max(0, Math.round(progress.get() * (count - 1))));
  return useSyncExternalStore(subscribe, read, () => 0);
}
