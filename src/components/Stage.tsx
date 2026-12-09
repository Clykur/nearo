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
 * Contains two sticky 100svh panels:
 *  - `back` (z-[1], behind the fixed WebGL Canvas at z-[2])
 *  - `front` (z-[3], above the fixed WebGL Canvas)
 * Both stay pinned while the section scrolls past.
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
      className={`relative w-full ${className}`}
      style={{ height: `${height}svh` }}
    >
      {/* Back layer: behind 3D canvas */}
      <div
        aria-hidden="true"
        className="sticky top-0 h-[100svh] w-full z-[1] pointer-events-none overflow-hidden"
      >
        {back}
      </div>

      {/* Front layer: above 3D canvas */}
      <div className="sticky top-0 h-[100svh] w-full z-[3] pointer-events-none -mt-[100svh] overflow-hidden">
        {front}
      </div>
    </section>
  );
}
