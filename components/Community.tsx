"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Reveal } from "./Reveal";

type CaseItem = {
  comment: string;
  reply: string;
  tag: string;
  label: string;
  emoji: string;
};

const CASES: CaseItem[] = [
  {
    tag: "Cas 1",
    label: "Batterie",
    emoji: "🔋",
    comment: "Vos trottinettes sont toujours déchargées.",
    reply:
      "Bonjour 👋 Merci pour votre retour. Nous faisons le maximum pour recharger les trottinettes tout au long de la journée. Si vous nous indiquez l'emplacement concerné en message privé, notre équipe pourra intervenir plus rapidement. 💚",
  },
  {
    tag: "Cas 2",
    label: "Frais de déblocage",
    emoji: "💳",
    comment: "Pourquoi dois-je payer des frais de déblocage ?",
    reply:
      "Hello! Ces frais garantissent l'entretien rigoureux et la sécurité de chaque trottinette à Rabat. Astuce : Notre Pass Étudiant / Mensuel supprime totalement les frais de déblocage ! 😉",
  },
  {
    tag: "Cas 3",
    label: "Compliment",
    emoji: "🌟",
    comment: "Franchement meilleur service de mobilité à Rabat.",
    reply:
      "Merci beaucoup pour votre message ! 😍 Toute l'équipe BZERBA est ravie de lire ce genre de retour. Nous espérons vous accompagner encore dans vos prochains trajets à Rabat. À très bientôt ! 💚",
  },
];

/* DM Chat Simulation inside a phone frame */
function DMSimulation({ item }: { item: CaseItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [showTyping, setShowTyping] = useState(false);
  const [showReply, setShowReply] = useState(false);

  useEffect(() => {
    if (!inView) return;
    setShowTyping(false);
    setShowReply(false);
    const t1 = setTimeout(() => setShowTyping(true), 600);
    const t2 = setTimeout(() => {
      setShowTyping(false);
      setShowReply(true);
    }, 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView, item.tag]);

  return (
    <div ref={ref}>
      {/* Instagram DM header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
        <div className="w-2 h-2 rounded-full bg-[var(--bz-green)] animate-pulse" />
        <img
          src="/image/logo bzerba transparent.png"
          alt="BZERBA"
          className="w-8 h-8 rounded-full bg-[var(--bz-green)]/20 p-1 brightness-0 invert"
        />
        <div className="flex-1">
          <span className="text-white text-xs font-semibold block">
            Service Client BZERBA
          </span>
          <span className="text-white/40 text-[9px]">En ligne</span>
        </div>
        <div className="flex gap-3 text-white/30">
          <span>📞</span>
          <span>📹</span>
        </div>
      </div>

      {/* Chat area */}
      <div className="px-4 py-6 min-h-[280px] flex flex-col justify-end gap-3">
        {/* User message (left) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex justify-start"
        >
          <div className="bg-white/10 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[85%]">
            <p className="text-white/80 text-sm leading-relaxed">
              {item.comment}
            </p>
          </div>
        </motion.div>

        {/* Typing indicator */}
        <AnimatePresence>
          {showTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex justify-end"
            >
              <div
                className="rounded-2xl rounded-br-sm px-4 py-3 flex gap-1.5 items-center"
                style={{
                  background: "rgba(31, 203, 107, 0.15)",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-[var(--bz-green)]"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.8,
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BZERBA reply (right) */}
        <AnimatePresence>
          {showReply && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-end"
            >
              <div
                className="rounded-2xl rounded-br-sm px-4 py-3 max-w-[88%]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(31, 203, 107, 0.2), rgba(31, 203, 107, 0.1))",
                  border: "1px solid rgba(31, 203, 107, 0.15)",
                }}
              >
                <p className="text-white/90 text-sm leading-relaxed">
                  {item.reply}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input bar */}
      <div className="px-4 py-3 border-t border-white/5 flex items-center gap-3">
        <div className="flex-1 bg-white/5 rounded-full px-4 py-2">
          <span className="text-white/20 text-xs">Envoyer un message...</span>
        </div>
        <span className="text-white/20 text-sm">📷</span>
      </div>
    </div>
  );
}

export default function Community() {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section
      id="communaute"
      className="px-6 md:px-12 py-24 lg:py-32 max-w-6xl mx-auto"
    >
      <Reveal>
        <span className="section-label">PARTIE 3</span>
        <h2 className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold mt-3 mb-4 tracking-tight">
          Gestion de communauté
        </h2>
        <p className="text-[var(--bz-gray)] max-w-2xl mb-12 leading-relaxed">
          Trois réponses réelles, pensées pour désamorcer la frustration
          sans nier le problème, et pour transformer un compliment en
          information utile.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-[1fr_1.2fr] gap-8 items-start">
        {/* Case selector tabs */}
        <Reveal direction="left">
          <div className="space-y-3">
            <h4 className="section-label mb-4">SÉLECTIONNEZ UN SCÉNARIO</h4>
            {CASES.map((c, i) => (
              <motion.button
                key={c.tag}
                onClick={() => setActiveCase(i)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 border ${activeCase === i
                    ? "border-[var(--bz-green)]/20 bg-[var(--bz-green-subtle)] shadow-sm"
                    : "border-transparent bg-white hover:bg-black/[0.02]"
                  }`}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-lg">{c.emoji}</span>
                  <span className="font-mono-tag text-[10px] tracking-[0.12em] text-[var(--bz-gray)]">
                    {c.tag.toUpperCase()} — {c.label.toUpperCase()}
                  </span>
                  {activeCase === i && (
                    <motion.div
                      layoutId="case-indicator"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--bz-green)]"
                    />
                  )}
                </div>
                <p className="text-sm text-[var(--bz-black)] leading-relaxed pl-8">
                  &quot;{c.comment}&quot;
                </p>
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* Phone DM simulation */}
        <Reveal direction="right">
          <motion.div
            className="phone-frame w-full max-w-[380px] mx-auto"
            style={{
              background: "var(--bz-black)",
              borderRadius: "2.5rem",
            }}
            whileHover={{ rotateY: -2, rotateX: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCase}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DMSimulation item={CASES[activeCase]} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
