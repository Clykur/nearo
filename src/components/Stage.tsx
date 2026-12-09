import React from "react";

interface StageProps {
  id?: string;
  beat: string;
  height: number; // section height in svh / vh (e.g. 240)
  back: React.ReactNode;
  front: React.ReactNode;
  className?: string;
}

/**
 * Scroll-driven Stage section.
 * - Mobile / portrait tablet / short landscape: natural document flow (no vertical clipping).
 * - Desktop (`>=1024px` and `>=640px` tall): two sticky `100svh` panels sandwiching the fixed WebGL Canvas.
 */
export function Stage({
  id,
  beat,
  height,
  back,
  front,
  className = "",
}: StageProps) {
  return (
    <section
      id={id}
      data-stage-beat={beat}
      className={`stage-section ${className}`}
      style={{ "--stage-height": `${height}svh` } as React.CSSProperties}
    >
      {/* Back layer: behind 3D canvas */}
      <div aria-hidden="true" className="stage-back">
        {back}
      </div>

      {/* Front layer: above 3D canvas */}
      <div className="stage-front">{front}</div>
    </section>
  );
}
