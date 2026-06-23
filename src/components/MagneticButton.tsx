"use client";

import { useRef } from "react";
import gsap from "gsap";

export default function MagneticButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const quick = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);

  const ensureQuick = () => {
    if (!quick.current && ref.current) {
      quick.current = {
        x: gsap.quickTo(ref.current, "x", { duration: 0.5, ease: "power3.out" }),
        y: gsap.quickTo(ref.current, "y", { duration: 0.5, ease: "power3.out" }),
      };
    }
    return quick.current;
  };

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    const q = ensureQuick();
    q?.x(relX * 0.35);
    q?.y(relY * 0.35);
  };

  const onLeave = () => {
    const q = ensureQuick();
    q?.x(0);
    q?.y(0);
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/5 px-10 py-5 text-sm font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors duration-300 hover:border-white/60 ${className}`}
    >
      <span className="absolute inset-0 -z-10 scale-0 rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-white opacity-0 transition-all duration-500 group-hover:scale-150 group-hover:opacity-20" />
      {children}
    </button>
  );
}
