"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

type AuditCard = {
  label: string;
  title: string;
  detail: string;
};

const FORCES: AuditCard[] = [
  {
    label: "Force",
    title: "Identite de marque coherente",
    detail:
      "Le vert BZERBA et le ton direct sont reconnaissables sur tous les supports — un vrai capital visuel a exploiter davantage.",
  },
  {
    label: "Force",
    title: "Positionnement local clair",
    detail:
      "BZERBA est clairement associée à la mobilité urbaine à Rabat. Cette identité locale facilite la mémorisation de la marque auprès des étudiants, des jeunes actifs et des touristes.",
  },
  {
    label: "Force",
    title: "Application simple a l'usage",
    detail:
      "Le parcours deverrouillage-trajet est court, ce qui reduit la friction par rapport a une voiture ou un taxi.",
  },
];

const FAIBLESSES: AuditCard[] = [
  {
    label: "A ameliorer",
    title: "Contenu trop centre produit",
    detail:
      "Les publications montrent surtout la trottinette, rarement les gens, les lieux ou les emotions vecues a Rabat.",
  },
  {
    label: "A ameliorer",
    title: "Frequence et continuite irregulieres",
    detail:
      "Des pics de publication suivis de silences cassent la dynamique d'algorithme et la confiance de la communaute.",
  },
  {
    label: "A ameliorer",
    title: "Reponses communautaires trop generiques",
    detail:
      "Les commentaires (plaintes, compliments) recoivent rarement une reponse personnalisee et actionnable.",
  },
];

const ACTIONS = [
  {
    week: "Semaine 1",
    title: "Audit + grille editoriale",
    detail:
      "Analyser les commentaires, les avis clients et les messages privés afin d'identifier les principaux irritants (batterie, disponibilité, frais de déblocage), puis définir les KPIs à suivre (engagement, ouvertures de l'application, temps de réponse).",
    icon: "🔍",
  },
  {
    week: "Semaine 2",
    title: "Contenu humain, pas produit",
    detail:
      "Lancer un format recurrent de temoignages courts d'usagers (etudiants, touristes) filmes au mobile.",
    icon: "🎬",
  },
  {
    week: "Semaine 3-4",
    title: "Systeme de reponse communaute",
    detail:
      "Mettre en place une charte de reponse rapide aux commentaires, avec ton chaleureux et actions concretes (pas de promesses vagues).",
    icon: "💬",
  },
];

/* Interactive Dashboard Card — expands on click with smooth animation */
function DashboardCard({
  card,
  accent,
  index,
}: {
  card: AuditCard;
  accent: "green" | "amber";
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const isGreen = accent === "green";

  return (
    <motion.button
      onClick={() => setExpanded((e) => !e)}
      className="w-full text-left group"
      aria-label={`${card.label}: ${card.title}. Cliquer pour plus de details.`}
      layout
    >
      <motion.div
        layout
        className="relative overflow-hidden rounded-2xl p-6 transition-all duration-500"
        style={{
          background: expanded
            ? isGreen
              ? "linear-gradient(135deg, rgba(31, 203, 107, 0.08), rgba(31, 203, 107, 0.02))"
              : "linear-gradient(135deg, rgba(232, 163, 61, 0.08), rgba(232, 163, 61, 0.02))"
            : "white",
          border: `1px solid ${expanded
            ? isGreen
              ? "rgba(31, 203, 107, 0.2)"
              : "rgba(232, 163, 61, 0.2)"
            : "rgba(0,0,0,0.06)"
            }`,
          boxShadow: expanded
            ? isGreen
              ? "0 0 0 1px rgba(31, 203, 107, 0.1), 0 8px 24px rgba(31, 203, 107, 0.06)"
              : "0 0 0 1px rgba(232, 163, 61, 0.1), 0 8px 24px rgba(232, 163, 61, 0.06)"
            : "0 1px 3px rgba(0,0,0,0.04)",
        }}
      >
        {/* Status indicator */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <motion.div
              className="w-2.5 h-2.5 rounded-full"
              style={{
                background: isGreen ? "var(--bz-green)" : "var(--bz-amber)",
              }}
              animate={
                isGreen
                  ? {}
                  : { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }
              }
              transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
            />
            <span
              className="font-mono-tag text-[10px] tracking-[0.15em]"
              style={{
                color: isGreen ? "var(--bz-green-dim)" : "var(--bz-amber)",
              }}
            >
              {card.label.toUpperCase()}
            </span>
          </div>
          <motion.span
            animate={{ rotate: expanded ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm opacity-30 group-hover:opacity-60 transition-opacity"
          >
            +
          </motion.span>
        </div>

        <h3 className="text-lg font-semibold leading-snug mb-1 tracking-tight">
          {card.title}
        </h3>

        <motion.div
          initial={false}
          animate={{
            height: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="text-sm text-[var(--bz-gray)] leading-relaxed pt-3 border-t border-black/5 mt-3">
            {card.detail}
          </p>
        </motion.div>
      </motion.div>
    </motion.button>
  );
}

/* Timeline Step Node */
function TimelineStep({
  action,
  index,
  total,
}: {
  action: (typeof ACTIONS)[0];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="flex-1 relative">
      {/* Connection line */}
      {index < total - 1 && (
        <motion.div
          className="hidden md:block absolute top-6 left-[calc(50%+20px)] right-0 h-px"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
          style={{
            background: "linear-gradient(90deg, var(--bz-green), transparent)",
            transformOrigin: "left",
          }}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Node */}
        <div className="flex items-center gap-3 mb-4">
          <motion.div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{
              background: "linear-gradient(135deg, var(--bz-green), var(--bz-green-dim))",
              boxShadow: "0 4px 12px rgba(31, 203, 107, 0.25)",
            }}
            animate={inView ? { scale: [0, 1.1, 1] } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
          >
            {action.icon}
          </motion.div>
          <span className="font-mono-tag text-[10px] tracking-[0.15em] text-[var(--bz-green-dim)]">
            {action.week.toUpperCase()}
          </span>
        </div>

        <h4 className="text-lg font-semibold mt-1 mb-2 tracking-tight">{action.title}</h4>
        <p className="text-sm text-[var(--bz-gray)] leading-relaxed">
          {action.detail}
        </p>
      </motion.div>
    </div>
  );
}

export default function Audit() {
  return (
    <section id="audit" className="px-6 md:px-12 py-24 lg:py-32 max-w-6xl mx-auto">
      <Reveal>
        <span className="section-label">PARTIE 1</span>
        <h2 className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold mt-3 mb-4 tracking-tight">
          Audit express
        </h2>
        <p className="text-[var(--bz-gray)] max-w-2xl mb-16 leading-relaxed">
          Trois forces a conserver, trois points a corriger, et un plan
          d&apos;action pour le premier mois. Cliquez sur une carte pour
          voir le raisonnement complet.
        </p>
      </Reveal>

      {/* Split-screen dashboard */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-20">
        {/* Forces column */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-[var(--bz-green)]" />
            <h3 className="font-mono-tag text-[11px] tracking-[0.15em] text-[var(--bz-green-dim)]">
              CE QUI FONCTIONNE
            </h3>
          </div>
          <RevealGroup className="flex flex-col gap-3">
            {FORCES.map((c, i) => (
              <RevealItem key={c.title} direction="left">
                <DashboardCard card={c} accent="green" index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* Faiblesses column */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <motion.div
              className="w-2 h-2 rounded-full bg-[var(--bz-amber)]"
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
            <h3 className="font-mono-tag text-[11px] tracking-[0.15em] text-[var(--bz-amber)]">
              CE QUI PEUT ÊTRE AMÉLIORÉ
            </h3>
          </div>
          <RevealGroup className="flex flex-col gap-3">
            {FAIBLESSES.map((c, i) => (
              <RevealItem key={c.title} direction="right">
                <DashboardCard card={c} accent="amber" index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>

      {/* Action Plan Timeline */}
      <Reveal>
        <div className="flex items-center gap-3 mb-8">
          <div
            className="px-3 py-1.5 rounded-lg font-mono-tag text-[10px] tracking-[0.12em]"
            style={{
              background: "var(--bz-green-subtle)",
              color: "var(--bz-green-dim)",
              border: "1px solid rgba(31, 203, 107, 0.12)",
            }}
          >
            PLAN D&apos;ACTION
          </div>
          <span className="font-mono-tag text-[10px] text-[var(--bz-gray)]">
            3 ACTIONS PRIORITAIRES — PREMIER MOIS
          </span>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-8">
        {ACTIONS.map((a, i) => (
          <TimelineStep key={a.week} action={a} index={i} total={ACTIONS.length} />
        ))}
      </div>
    </section>
  );
}
