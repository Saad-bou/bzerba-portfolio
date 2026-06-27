"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const LINES = [
  "Si je rejoins BZERBA demain,",
  "ma première campagne s'appelle",
  "\u00ab Cet été, Rabat roule autrement \u00bb.",
];

const SUBTEXT =
  "Elle partirait d'une idée simple : montrer des situations que tous les habitants de Rabat connaissent (embouteillages, recherche de parking, attente d'un taxi ou d'un bus) avant de présenter BZERBA comme la solution la plus rapide et la plus simple. J'ai choisi cette campagne parce qu'elle met l'accent sur le bénéfice concret pour l'utilisateur plutôt que sur la trottinette elle-même. Son efficacité serait mesurée grâce aux ouvertures de l'application, au taux d'engagement et au nombre de premiers trajets générés.";

export default function Vision() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section
      id="vision"
      ref={ref}
      className="relative px-6 md:px-12 py-32 lg:py-40 bg-[var(--bz-black)] text-[var(--bz-paper)] overflow-hidden noise-overlay"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-[0.04]"
        animate={{
          background: [
            "radial-gradient(ellipse at 20% 50%, var(--bz-green) 0%, transparent 60%)",
            "radial-gradient(ellipse at 80% 50%, var(--bz-green) 0%, transparent 60%)",
            "radial-gradient(ellipse at 20% 50%, var(--bz-green) 0%, transparent 60%)",
          ],
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        aria-hidden="true"
      />

      {/* Decorative route line */}
      <svg
        viewBox="0 0 1200 400"
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.path
          d="M-50,200 C200,100 400,300 600,200 C800,100 1000,250 1250,180"
          stroke="var(--bz-green)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
        />
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 pill mb-10"
          style={{
            background: "rgba(31, 203, 107, 0.1)",
            border: "1px solid rgba(31, 203, 107, 0.15)",
            color: "var(--bz-green)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--bz-green)] animate-pulse" />
          PARTIE 5 — VISION PERSONNELLE
        </motion.span>

        {/* Cinematic line-by-line text reveal */}
        <div className="mt-8 mb-12 space-y-1">
          {LINES.map((line, i) => (
            <div key={line} className="overflow-hidden">
              <motion.h2
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={
                  inView
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : {}
                }
                transition={{
                  duration: 0.8,
                  delay: 0.2 + i * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`text-2xl md:text-4xl lg:text-[3.25rem] font-bold leading-tight tracking-tight ${i === 2 ? "gradient-text glow-green-text" : ""
                  }`}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-16 h-px bg-[var(--bz-green)]/30 mb-8" />
          <p className="text-white/50 text-base md:text-lg leading-relaxed max-w-2xl font-light">
            {SUBTEXT}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
