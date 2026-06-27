"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#audit", label: "Audit" },
  { href: "#contenu", label: "Contenu" },
  { href: "#communaute", label: "Communauté" },
  { href: "#ia", label: "IA" },
  { href: "#vision", label: "Vision" },
];

const FLOATING_BADGES = [
  { label: "4 formats", delay: 0.6, x: "75%", y: "18%" },
  { label: "3 audiences", delay: 0.8, x: "82%", y: "42%" },
  { label: "1 stratégie", delay: 1.0, x: "70%", y: "65%" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-dark py-3 shadow-lg shadow-black/10"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 max-w-7xl mx-auto">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/image/logo bzerba transparent.png"
            alt="BZERBA"
            className="h-8 w-auto brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="hidden sm:inline font-mono-tag text-[10px] tracking-[0.2em] text-white/40 border-l border-white/10 pl-3">
            CAS PRATIQUE
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative px-4 py-2 font-mono-tag text-[11px] tracking-wide text-white/50 hover:text-white transition-colors group"
            >
              {item.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-[var(--bz-green)] group-hover:w-3/4 transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-white/70"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-5 h-px bg-white/70"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-white/70"
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass-dark border-t border-white/5 mt-2"
        >
          <div className="flex flex-col px-6 py-4 gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-mono-tag text-xs tracking-wide text-white/60 hover:text-white transition-colors border-b border-white/5 last:border-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 0.3], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <>
      <Navbar />
      <header className="relative min-h-screen flex flex-col overflow-hidden bg-[var(--bz-black)] text-[var(--bz-paper)] noise-overlay">
        {/* Animated dot grid background */}
        <motion.div
          className="absolute inset-0 dot-grid opacity-30"
          style={{ y: bgY }}
          aria-hidden="true"
        />

        {/* Animated route lines */}
        <svg
          viewBox="0 0 1200 800"
          className="absolute inset-0 w-full h-full opacity-[0.06]"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <motion.path
            d="M-50,650 C200,650 250,500 450,500 C650,500 650,300 850,300 C1000,300 1050,150 1250,150"
            stroke="var(--bz-green)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: "easeOut", delay: 0.5 }}
          />
          <motion.path
            d="M-50,200 C150,200 200,380 400,380 C600,380 600,600 850,600 C1000,600 1100,700 1250,700"
            stroke="var(--bz-green)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeOut", delay: 1 }}
          />
          <motion.path
            d="M-50,400 C100,400 300,250 500,350 C700,450 800,200 1000,250 C1100,270 1200,400 1300,350"
            stroke="var(--bz-green)"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.5, ease: "easeOut", delay: 1.5 }}
          />
        </svg>

        {/* Radial gradient spotlight */}
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.08]"
          style={{
            background: "radial-gradient(circle, var(--bz-green) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Main hero content */}
        <motion.div
          className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-12 max-w-5xl pt-24"
          style={{ opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="pill">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--bz-green)] animate-pulse" />
              ÉTUDE DE CAS
            </span>
            <span className="font-mono-tag text-[10px] text-white/30 tracking-wider">
              VISIOCONFÉRENCE BZERBA
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-4xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.05] mb-8 tracking-tight"
          >
            Comment faire de{" "}
            <span className="gradient-text glow-green-text">
              BZERBA
            </span>
            <br />
            le réflexe mobilité à Rabat&nbsp;?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-base md:text-lg text-white/55 max-w-2xl mb-12 leading-relaxed font-light"
          >
            Une approche <strong className="text-white">data-driven</strong>,{" "}
            <strong className="text-white">créative</strong> et{" "}
            <strong className="text-white">automatisée</strong> pour conquérir
            l&apos;audience urbaine de Rabat (Étudiants, Jeunes Actifs, Touristes)
            pendant l&apos;été.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex items-center gap-5"
          >
            <a
              href="#audit"
              className="relative inline-flex items-center gap-2.5 bg-[var(--bz-green)] text-[var(--bz-black)] font-semibold px-7 py-3.5 rounded-full hover:shadow-lg hover:shadow-[var(--bz-green)]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              Découvrir l&apos;approche
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </a>
            <span className="font-mono-tag text-[11px] text-white/30">
              Par Saad Bouhamou
            </span>
          </motion.div>
        </motion.div>

        {/* Floating KPI badges — desktop only */}
        <div className="hidden lg:block">
          {FLOATING_BADGES.map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: badge.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute glass-dark rounded-xl px-4 py-2.5 font-mono-tag text-[11px] text-white/70 tracking-wide"
              style={{ left: badge.x, top: badge.y }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + Math.random() * 2,
                  ease: "easeInOut",
                  delay: Math.random() * 1,
                }}
              >
                {badge.label}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="relative z-10 px-6 md:px-12 py-6 font-mono-tag text-[11px] text-white/25 flex items-center justify-between"
        >
          <span>Rabat, Maroc</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1 text-white/20"
          >
            <span className="text-[9px] tracking-widest">SCROLL</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v8M2 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <span>Growth Marketer & Tech-Driven Content Creator</span>
        </motion.div>
      </header>
    </>
  );
}
