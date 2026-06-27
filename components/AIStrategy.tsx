"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal } from "./Reveal";

const AI_NODES = [
  {
    tool: "Canva AI",
    icon: "🎨",
    usage:
      "Generer rapidement des variantes visuelles de posts (palettes, mises en page) a partir d'un seul brief, pour tester plusieurs directions avant publication.",
    limit:
      "Aucune photo de personne generee par IA presentee comme un vrai usager — uniquement des visuels graphiques ou des photos reelles.",
    color: "#8B5CF6",
  },
  {
    tool: "ChatGPT",
    icon: "🧠",
    usage:
      "Accelerer le brainstorming de hooks et de legendes, puis reecrire chaque texte a la main pour garder une voix BZERBA reconnaissable.",
    limit:
      "Jamais de reponse a un commentaire communautaire generee et publiee sans relecture humaine prealable.",
    color: "#10B981",
  },
  {
    tool: "CapCut AI",
    icon: "✂️",
    usage:
      "Sous-titrage automatique et nettoyage audio des Reels pour gagner du temps de montage sur les formats courts.",
    limit:
      "Le script et le ton restent ecrits par une personne — l'IA monte, elle n'invente pas le message de marque.",
    color: "#3B82F6",
  },
];

function WorkflowNode({
  node,
  index,
  isLast,
}: {
  node: (typeof AI_NODES)[0];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <div ref={ref} className="relative">
      {/* Connection beam to next node */}
      {!isLast && (
        <motion.div
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-full w-px h-12"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={inView ? { scaleY: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
          style={{
            background: `linear-gradient(180deg, ${node.color}40, transparent)`,
            transformOrigin: "top",
          }}
        >
          {/* Flowing particle */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-1 h-3 rounded-full"
            style={{ background: node.color }}
            animate={{ top: ["-10%", "110%"] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              delay: index * 0.5,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-left"
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div
            className="relative overflow-hidden rounded-2xl p-6 transition-all duration-500"
            style={{
              background: expanded
                ? `linear-gradient(135deg, ${node.color}08, ${node.color}03)`
                : "white",
              border: `1px solid ${expanded ? `${node.color}25` : "rgba(0,0,0,0.06)"}`,
              boxShadow: expanded
                ? `0 0 0 1px ${node.color}15, 0 12px 32px ${node.color}10`
                : "0 1px 3px rgba(0,0,0,0.04)",
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
              {/* Icon node */}
              <motion.div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                style={{
                  background: `linear-gradient(135deg, ${node.color}20, ${node.color}08)`,
                  border: `1px solid ${node.color}20`,
                }}
                animate={
                  inView
                    ? { scale: [0, 1.1, 1], rotate: [0, -5, 0] }
                    : { scale: 0 }
                }
                transition={{
                  duration: 0.6,
                  delay: 0.2 + index * 0.15,
                }}
              >
                {node.icon}
              </motion.div>

              <div className="flex-1">
                <h4 className="text-lg font-semibold tracking-tight">
                  {node.tool}
                </h4>
                <span className="font-mono-tag text-[10px] tracking-wider text-[var(--bz-gray)]">
                  OUTIL IA #{index + 1}
                </span>
              </div>

              {/* Expand icon */}
              <motion.span
                animate={{ rotate: expanded ? 45 : 0 }}
                className="text-sm opacity-30"
              >
                +
              </motion.span>
            </div>

            {/* Usage — always visible */}
            <div className="mb-3">
              <span className="font-mono-tag text-[9px] tracking-[0.15em] text-[var(--bz-green-dim)] block mb-1.5">
                USAGE CONCRET
              </span>
              <p className="text-sm text-[var(--bz-gray)] leading-relaxed">
                {node.usage}
              </p>
            </div>

            {/* Guardrail — expandable */}
            <motion.div
              initial={false}
              animate={{
                height: expanded ? "auto" : 0,
                opacity: expanded ? 1 : 0,
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                className="pt-3 mt-3 border-t"
                style={{ borderColor: `${node.color}15` }}
              >
                <div className="flex items-start gap-2">
                  <span className="text-amber-500 text-xs mt-0.5">⚠️</span>
                  <div>
                    <span className="font-mono-tag text-[9px] tracking-[0.15em] text-[var(--bz-amber)] block mb-1.5">
                      LIMITE IMPOSÉE
                    </span>
                    <p className="text-sm text-[var(--bz-gray)] leading-relaxed">
                      {node.limit}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.button>
      </motion.div>
    </div>
  );
}

export default function AIStrategy() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="ia"
      ref={ref}
      className="px-6 md:px-12 py-24 lg:py-32 bg-[var(--bz-paper-warm)]"
    >
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <span className="section-label">PARTIE 4</span>
          <h2 className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold mt-3 mb-4 tracking-tight">
            Plan IA — utile, jamais artificiel
          </h2>
          <p className="text-[var(--bz-gray)] max-w-2xl mb-14 leading-relaxed">
            L&apos;IA accélère la production, jamais la relation avec la
            communauté. Trois usages concrets, trois limites assumées.
          </p>
        </Reveal>

        {/* Workflow pipeline */}
        <div className="space-y-12 md:space-y-0 md:flex md:flex-col md:gap-6">
          {AI_NODES.map((node, i) => (
            <WorkflowNode
              key={node.tool}
              node={node}
              index={i}
              isLast={i === AI_NODES.length - 1}
            />
          ))}
        </div>

        {/* Bottom principle */}
        <Reveal delay={0.2}>
          <motion.div
            className="mt-12 p-5 rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg, var(--bz-green-subtle), transparent)",
              border: "1px solid rgba(31, 203, 107, 0.1)",
            }}
          >
            <div className="flex items-start gap-3">
              <span className="text-lg">💡</span>
              <p className="text-sm text-[var(--bz-gray)] leading-relaxed">
                <span className="font-medium text-[var(--bz-black)]">
                  Principe général :
                </span>{" "}
                l&apos;IA est un accélérateur de production, jamais un substitut
                à la relation avec la communauté. Toute publication finale passe
                par une relecture humaine avant mise en ligne.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
