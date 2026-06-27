"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const BONUSES = [
  {
    num: "01",
    icon: "⚡",
    title: "Audit Lighthouse de cette page",
    detail:
      "Cette étude de cas est elle-même optimisée (performance, accessibilité, SEO) — la preuve par l'exemple plutôt que par la promesse.",
  },
  {
    num: "02",
    icon: "📅",
    title: "Calendrier éditorial type, prêt à l'emploi",
    detail:
      "Une trame de 4 semaines avec formats, fréquence et objectifs par publication, transférable au community manager de BZERBA dès le jour 1.",
  },
  {
    num: "03",
    icon: "🚀",
    title: "Prototype interactif",
    detail:
      "Landing page interactive déployée sur Vercel Un prototype responsive imaginant une campagne estivale BZERBA avec animations, mockups, micro-interactions et intégration des contenus présentés dans cette étude de cas. Objectif : montrer ma capacité à transformer une idée marketing en expérience digitale concrète.",
  },
];

function BonusCard({
  bonus,
  index,
}: {
  bonus: (typeof BONUSES)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="group relative h-full"
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div
        className="h-full rounded-2xl p-6 transition-all duration-500"
        style={{
          background: "white",
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow:
            "0 1px 3px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04)",
        }}
      >
        {/* Glow effect on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            boxShadow:
              "0 0 0 1px rgba(31, 203, 107, 0.1), 0 8px 30px rgba(31, 203, 107, 0.08)",
          }}
        />

        {/* Number badge */}
        <div className="flex items-center justify-between mb-5">
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: "var(--bz-green-subtle)",
              border: "1px solid rgba(31, 203, 107, 0.1)",
            }}
            initial={{ scale: 0 }}
            animate={inView ? { scale: [0, 1.15, 1] } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
          >
            {bonus.icon}
          </motion.div>
          <span className="font-mono-tag text-[28px] font-bold text-black/[0.04] group-hover:text-[var(--bz-green)]/10 transition-colors">
            {bonus.num}
          </span>
        </div>

        <h3 className="text-lg font-semibold mb-3 tracking-tight leading-snug">
          {bonus.title}
        </h3>
        <p className="text-sm text-[var(--bz-gray)] leading-relaxed">
          {bonus.detail}
        </p>
      </div>
    </motion.div>
  );
}

export default function BonusAndCTA() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* Bonus Section */}
      <section className="px-6 md:px-12 py-24 lg:py-32 max-w-6xl mx-auto">
        <Reveal>
          <span className="section-label">BONUS</span>
          <h2 className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold mt-3 mb-4 tracking-tight">
            Ce que j&apos;ai ajouté sans qu&apos;on me le demande
          </h2>
          <p className="text-[var(--bz-gray)] max-w-xl mb-14 leading-relaxed">
            Trois livrables supplémentaires, prêts à être utilisés dès le premier jour.
          </p>
        </Reveal>

        <RevealGroup className="grid md:grid-cols-3 gap-6">
          {BONUSES.map((b, i) => (
            <RevealItem key={b.title}>
              <BonusCard bonus={b} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Footer CTA */}
      <footer
        ref={ctaRef}
        className="relative px-6 md:px-12 py-24 lg:py-32 bg-[var(--bz-black)] text-[var(--bz-paper)] overflow-hidden noise-overlay"
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, var(--bz-green) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={ctaInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <img
              src="/image/logo bzerba transparent.png"
              alt="BZERBA"
              className="h-10 w-auto mx-auto brightness-0 invert opacity-40"
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={
              ctaInView
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : {}
            }
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl md:text-5xl lg:text-[3.5rem] font-bold mb-6 tracking-tight"
          >
            Merci pour votre temps.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-white/45 max-w-xl mx-auto mb-12 leading-relaxed font-light"
          >
            Cette étude de cas est une démonstration de ma vision, de ma créativité
            et de ma manière de transformer une idée en campagne concrète.
            J&apos;espère avoir l&apos;occasion d&apos;échanger avec l&apos;équipe BZERBA
            pour imaginer ensemble les prochaines actions à mettre en place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            {/* Primary CTA — animated border */}
            <a
              href="mailto:bouhamousaad@gmail.com"
              className="relative group inline-flex items-center gap-2.5 bg-[var(--bz-green)] text-[var(--bz-black)] font-semibold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-[var(--bz-green)]/20 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <span>bouhamousaad@gmail.com</span>
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                →
              </motion.span>
              {/* Pulse ring */}
              <span
                className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{
                  border: "2px solid var(--bz-green)",
                  animationDuration: "2s",
                }}
              />
            </a>

            <a
              href="tel:+212649409914"
              className="font-mono-tag text-sm text-white/50 hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <span className="text-base">📞</span>
              +212 6 49 40 99 14
            </a>
          </motion.div>

          {/* Footer attribution */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ctaInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-20 pt-8 border-t border-white/5"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-mono-tag text-[11px] text-white/20">
                © 2026 Saad Bouhamou — Conçu et développé avec Next.js, React, Tailwind CSS, Framer Motion et IA générative.
              </p>
              <p className="font-mono-tag text-[11px] text-white/20">
                Rabat, Maroc
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
}
