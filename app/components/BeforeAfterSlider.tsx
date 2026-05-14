"use client";

import { useRef, useState, useEffect, useCallback } from "react";

interface Props {
  before: string;
  after: string;
  index: number;
}

export default function BeforeAfterSlider({ before, after, index }: Props) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const update = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const calcPos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  // Attach to container with passive:false to block scroll AND zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let active = false;

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      active = true;
      calcPos(e.touches[0].clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!active) return;
      e.preventDefault();
      calcPos(e.touches[0].clientX);
    };
    const onTouchEnd = () => { active = false; };

    el.addEventListener("touchstart", onTouchStart, { passive: false });
    el.addEventListener("touchmove",  onTouchMove,  { passive: false });
    el.addEventListener("touchend",   onTouchEnd);

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove",  onTouchMove);
      el.removeEventListener("touchend",   onTouchEnd);
    };
  }, [calcPos]);

  // Mouse drag
  const dragging = useRef(false);
  const onMouseDown = () => { dragging.current = true; };
  const onMouseMove = (e: React.MouseEvent) => { if (dragging.current) calcPos(e.clientX); };
  const onMouseUp   = () => { dragging.current = false; };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden select-none cursor-col-resize"
      style={{ touchAction: "none" }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* After — base layer */}
      <img
        src={after}
        alt={`After ${index + 1}`}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      {/* Before — clipped to pos% */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ width: `${pos}%` }}
      >
        <img
          src={before}
          alt={`Before ${index + 1}`}
          className="absolute inset-0 h-full object-cover pointer-events-none"
          style={{ width: containerWidth > 0 ? containerWidth : "100%" }}
          draggable={false}
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white pointer-events-none"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 bg-white rounded-full shadow-xl flex items-center justify-center pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <svg className="w-5 h-5 text-[#012d1d]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-4 5 4 5M16 7l4 5-4 5" />
        </svg>
      </div>

      {/* Labels */}
      <span className="absolute bottom-3 left-3 bg-black/50 text-white text-xs font-bold font-[family-name:var(--font-work-sans)] uppercase tracking-widest px-3 py-1.5 rounded-full pointer-events-none">
        Before
      </span>
      <span className="absolute bottom-3 right-3 bg-[#006c48]/80 text-white text-xs font-bold font-[family-name:var(--font-work-sans)] uppercase tracking-widest px-3 py-1.5 rounded-full pointer-events-none">
        After
      </span>
    </div>
  );
}
