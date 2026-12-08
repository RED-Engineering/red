"use client";

import { useStoryMotion } from "@/components/StoryMotion";

export function ContourField() {
  const { beat, tone } = useStoryMotion();
  return (
    <div className="contour-field" data-tone={tone} aria-hidden="true">
      <div className="field-drift" />
      {beat > 0 && <div key={beat} className="field-echo" />}
    </div>
  );
}
