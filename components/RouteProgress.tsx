"use client";

import { useScroll, useTransform, motion } from "framer-motion";

/**
 * RouteProgress
 * Premium scroll progress indicator — a glowing BZERBA green line with
 * a scooter icon riding along the path. The progress metaphor ties
 * directly to the product (real-time ride tracking).
 */

const NAV_DOTS = [
  { pos: 0, label: "Hero" },
  { pos: 0.15, label: "Audit" },
  { pos: 0.35, label: "Contenu" },
  { pos: 0.55, label: "Communauté" },
  { pos: 0.7, label: "IA" },
  { pos: 0.82, label: "Vision" },
  { pos: 1, label: "Contact" },
];

export default function RouteProgress() {
  const { scrollYProgress } = useScroll();
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scooterX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 h-[4px]"
      style={{ background: "rgba(10, 12, 11, 0.06)" }}
      aria-hidden="true"
    >
      {/* Glow layer */}
      <svg
        viewBox="0 0 1000 4"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        style={{ filter: "blur(3px)" }}
      >
        <motion.path
          d="M0,2 L1000,2"
          stroke="var(--bz-green)"
          strokeWidth="4"
          fill="none"
          style={{ pathLength }}
          strokeLinecap="round"
        />
      </svg>
      {/* Crisp line */}
      <svg
        viewBox="0 0 1000 4"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <motion.path
          d="M0,2 L1000,2"
          stroke="var(--bz-green)"
          strokeWidth="3"
          fill="none"
          style={{ pathLength }}
          strokeLinecap="round"
        />
      </svg>

      {/* Section dots */}
      {NAV_DOTS.map((dot) => (
        <div
          key={dot.label}
          className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--bz-green)]/30"
          style={{ left: `${dot.pos * 100}%` }}
        />
      ))}

      {/* Scooter rider */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
        style={{ left: scooterX }}
      >
        <span className="text-[10px] drop-shadow-sm" role="img" aria-label="trottinette">🛴</span>
      </motion.div>
    </div>
  );
}
