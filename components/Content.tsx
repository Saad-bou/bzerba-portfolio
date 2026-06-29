"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Reveal } from "./Reveal";

type Tab = "post" | "stories" | "reel";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "post", label: "Instagram Post", icon: "📸" },
  { id: "stories", label: "Stories", icon: "📱" },
  { id: "reel", label: "Reel / TikTok", icon: "🎬" },
];

const CAMPAIGN_HASHTAGS = [
  "#BzerbaSummer",
  "#RabatRoule",
  "#BzerbaApp",
  "#BZERBA",
  "#RouleCetEte",
  "#RabatMaVille",
  "#MobiliteUrbaine",
  "#SansVoiture",
  "#EteAuMaroc",
];

/* ========== WATERMARK COMPONENT ========== */
function BzerbaWatermark() {
  return (
    <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1 opacity-60">
      <img
        src="/image/logo bzerba transparent.png"
        alt=""
        className="h-[15px] w-auto brightness-0 invert"
      />
    </div>
  );
}

/* ========== PHONE FRAME COMPONENT ========== */
function PhoneFrame({
  children,
  className = "",
  aspect = "square",
}: {
  children: React.ReactNode;
  className?: string;
  aspect?: "square" | "portrait" | "story";
}) {
  const aspectClass = {
    square: "w-[min(100%,300px)] sm:w-[300px]",
    portrait: "w-[min(100%,280px)] sm:w-[280px]",
    story: "w-[min(100%,240px)] sm:w-[240px]",
  };

  return (
    <div
      className={`mx-auto phone-frame ${aspectClass[aspect]} ${className}`}
    >
      <div className="phone-notch" />
      {children}
    </div>
  );
}

/* ========== POST MOCKUP ========== */
function PostMockup() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-start">
      {/* Phone frame with real image */}
      <Reveal direction="left">
        <motion.div
          style={{ perspective: "1200px" }}
        >
          <PhoneFrame className="group lg:hover:!overflow-visible transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">
            {/* Instagram header */}
            <div className="flex items-center gap-2.5 px-3 py-3 bg-white border-b border-black/5 relative z-20">
              <img
                src="/image/logo insta.jpg"
                alt="BZERBA"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[var(--bz-green)]/30"
              />
              <div className="flex-1">
                <span className="text-xs font-semibold block">bzerba.app</span>
                <span className="text-[9px] text-gray-400">Rabat, Maroc</span>
              </div>
              <span className="text-gray-300">•••</span>
            </div>

            {/* Post image */}
            <div className="relative aspect-square bg-gray-100 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] lg:group-hover:scale-[1.8] lg:group-hover:z-[100] lg:group-hover:shadow-[0_0_150px_var(--bz-green)] lg:group-hover:rounded-2xl cursor-pointer">
              <img
                src="/image/insta-post.png"
                alt="Post Instagram BZERBA — campagne été"
                className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] lg:group-hover:rounded-2xl"
              />
              <BzerbaWatermark />
            </div>

            {/* Post footer */}
            <div className="px-3 py-3 bg-white text-xs space-y-2">
              <div className="flex gap-4 text-lg">
                <motion.span
                  whileHover={{ scale: 1.3 }}
                  className="cursor-pointer"
                >
                  ♡
                </motion.span>
                <span>💬</span>
                <span>⤳</span>
                <span className="ml-auto">⌕</span>
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="font-semibold">bzerba.app</span> Été à Rabat,
                sans chercher de parking. 🛴💚
              </motion.p>
            </div>
          </PhoneFrame>
        </motion.div>
      </Reveal>

      {/* Copy details */}
      <Reveal direction="right">
        <div className="space-y-6">
          <div>
            <h4 className="section-label mb-3">TEXTE DE PUBLICATION</h4>
            <div className="card-surface p-5">
              <p className="text-sm leading-relaxed text-[var(--bz-black)]">
                Cet été, Rabat se traverse autrement. ☀️🛴
                <br />
                <br />
                Plus de bouchons sur la Corniche, plus de parking introuvable
                près de l&apos;Agdal : juste vous, le vent, et un trajet qui
                commence en un scan.
                <br />
                <br />
                Débloquez votre été avec BZERBA — l&apos;app est dans votre
                poche, la ville est à vous.
              </p>
            </div>
          </div>

          <div>
            <h4 className="section-label mb-3">HASHTAGS</h4>
            <div className="flex flex-wrap gap-2">
              {CAMPAIGN_HASHTAGS.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="section-label mb-3">DIRECTION VISUELLE</h4>
            <p className="text-sm text-[var(--bz-gray)] leading-relaxed">
              Photo ou rendu IA : un trajet vu de haut (style carte stylisée),
              palette dégradé vert/noir, typo BZERBA en surimpression.
              Reproductible gratuitement avec Canva (calque carte + texte) sans
              dépendre d&apos;un outil payant.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ========== STORIES MOCKUP ========== */
const STORIES_DATA = [
  {
    title: "1. Le problème",
    text: "Coincé dans les bouchons à 18h ? On connaît.",
    cta: "Glissez pour la suite →",
    image: "/image/story 1.jpeg",
  },
  {
    title: "2. La solution",
    text: "Une BZERBA est probablement à moins de 2 minutes de vous.",
    cta: "Glissez pour voir comment →",
    image: "/image/story 2.jpeg",
  },
  {
    title: "3. L'action",
    text: "Premier trajet de l'été : -20% avec le code ETE26.",
    cta: "Toucher pour ouvrir l'app ↑",
    image: "/image/story 3.jpeg",
  },
];

function StoriesMockup() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const start = Date.now();
    const duration = 3500;
    const id = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(elapsed / duration, 1);
      setProgress(pct);
      if (pct >= 1) {
        clearInterval(id);
        setActive((a) => (a + 1) % STORIES_DATA.length);
      }
    }, 50);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Stories fan display */}
      <Reveal direction="left">
        <div className="flex flex-col md:flex-row justify-center items-center md:items-end gap-4 md:gap-4">
          {STORIES_DATA.map((story, i) => {
            const isActive = i === active;
            const offset = (i - 1) * 4;
            return (
              <motion.div
                key={i}
                className="cursor-pointer relative lg:hover:z-[100] w-full max-w-[240px] md:w-auto md:max-w-none"
                animate={{
                  scale: isActive ? 1 : 0.9,
                  y: isActive ? 0 : 12,
                  rotateZ: offset,
                  opacity: isActive ? 1 : 0.6,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                onClick={() => setActive(i)}
              >
                <div className="phone-frame w-full max-w-[240px] md:max-w-none md:w-[180px] group lg:hover:!overflow-visible transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">
                  {/* Progress bars — only on active */}
                  {isActive && (
                    <div className="absolute top-3 left-3 right-3 flex gap-1 z-20">
                      {STORIES_DATA.map((_, si) => (
                        <div
                          key={si}
                          className="h-[2px] flex-1 rounded-full bg-white/25 overflow-hidden"
                        >
                          <div
                            className="h-full bg-white transition-all duration-100"
                            style={{
                              width:
                                si < active
                                  ? "100%"
                                  : si === active
                                    ? `${progress * 100}%`
                                    : "0%",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Story image */}
                  <div className="aspect-[9/16] relative transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] lg:group-hover:scale-[1.5] lg:group-hover:z-[100] lg:group-hover:shadow-[0_0_150px_var(--bz-green)] lg:group-hover:rounded-2xl cursor-pointer">
                    <img
                      src={story.image}
                      alt={`Story ${i + 1}`}
                      className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] lg:group-hover:rounded-2xl"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] lg:group-hover:rounded-2xl pointer-events-none" />
                    {/* Text overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-4 z-10">
                      <span className="font-mono-tag text-[8px] text-white/60 mb-1">
                        {story.title}
                      </span>
                      <p className="text-white text-[11px] font-medium leading-snug mb-2">
                        {story.text}
                      </p>
                      <span className="font-mono-tag text-[8px] text-white/50 flex items-center gap-1">
                        {story.cta}
                      </span>
                    </div>
                    <BzerbaWatermark />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Reveal>

      {/* Copy details */}
      <Reveal direction="right">
        <div className="space-y-5">
          <h4 className="section-label">
            OBJECTIF : OUVERTURES D&apos;APPLICATION
          </h4>
          <p className="text-sm leading-relaxed text-[var(--bz-gray)]">
            Structure en 3 temps : tension (problème reconnaissable) → résolution
            (BZERBA comme réponse immédiate) → action (code promo qui force
            l&apos;ouverture de l&apos;app pour être utilisé). Chaque story dure
            3 à 4 secondes maximum, lecture mobile pure.
          </p>
          <p className="text-sm leading-relaxed text-[var(--bz-gray)]">
            Sticker de sondage sur la story 2 (&quot;Vous prenez le bus ou la
            trottinette ?&quot;) pour faire grimper le taux de réponse et
            signaler le compte comme actif à l&apos;algorithme.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {["#BzerbaSummer", "#RabatRoule", "#BzerbaApp"].map((tag) => (
              <span key={tag} className="pill">{tag}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ========== REEL / TIKTOK MOCKUP ========== */
const REEL_BEATS = [
  {
    time: "0-2s",
    text: "\"Chaque été... Rabat ralentit.\"",
    action: "N&B. Trafic, stress, attente de taxi.",
  },
  {
    time: "2-5s",
    text: "\"Embouteillages. Attente. Stress.\"",
    action: "N&B. Quelqu'un dort dans le bus, piéton fatigué.",
  },
  {
    time: "5-7s",
    text: "\"Et si un simple scan changeait tout ?\"",
    action: "Trottinette verte traverse l'écran. Passage en couleur.",
  },
  {
    time: "7-12s",
    text: "\"La ville reprend vie.\"",
    action: "Sourire, ville dynamique, musique upbeat.",
  },
  {
    time: "12-15s",
    text: "\"BZERBA. Déverrouille. Roule. Profite.\"",
    action: "Logo + CTA : L'été n'attend pas. Télécharge BZERBA.",
  },
];

function ReelScript() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-10 items-start">
      {/* Floating phone with play overlay */}
      <Reveal direction="left">
        <motion.div
          className="flex justify-center mx-auto"
          style={{ perspective: "1200px" }}
        >
          <div className="phone-frame w-[min(100%,260px)] sm:w-[260px]">
            <div 
              className="aspect-[9/16] relative bg-gradient-to-br from-[var(--bz-green-dim)] via-[var(--bz-black)] to-[var(--bz-green)] overflow-hidden cursor-pointer"
              onClick={togglePlay}
            >
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                src="/vidio/coming%20soon.mp4"
                preload="metadata"
                loop
                playsInline
              />
              {/* TikTok UI chrome */}
              <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                <span className="font-mono-tag text-[9px] text-white/50">
                  REEL PREVIEW
                </span>
                <span className="text-white/40 text-xs">🎵</span>
              </div>

              {/* Center content */}
              {!isPlaying && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                  {/* Glassmorphism play button */}
                  <motion.div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      background: "rgba(255, 255, 255, 0.15)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      boxShadow:
                        "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      boxShadow: [
                        "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                        "0 8px 32px rgba(31, 203, 107, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                        "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                      ],
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-8 h-8 text-white ml-1"
                      fill="currentColor"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.div>
                  <span className="font-mono-tag text-[10px] text-white/50 mt-4">
                    TOUCHER POUR LIRE
                  </span>
                </div>
              )}

              {/* Bottom TikTok info */}
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <p className="text-white text-xs font-medium mb-1">
                  @bzerba.app
                </p>
                <p className="text-white/60 text-[10px]">
                  Rabat, avant BZERBA. 🖤💚
                </p>
              </div>

              {/* Right-side TikTok actions */}
              <div className="absolute right-3 bottom-20 flex flex-col gap-4 z-10 items-center">
                {["♡", "💬", "⤳", "🔖"].map((icon, i) => (
                  <motion.span
                    key={i}
                    className="text-white text-sm"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 0.7, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {icon}
                  </motion.span>
                ))}
              </div>

              <BzerbaWatermark />
            </div>
          </div>
        </motion.div>
      </Reveal>

      {/* Script details */}
      <Reveal direction="right">
        <div className="space-y-6">
          <div>
            <h4 className="section-label mb-3">CONCEPT</h4>
            <p className="text-sm leading-relaxed">
              &quot;Rabat, avant BZERBA.&quot; Contraste cinématographique fort entre la mobilité urbaine stressante (en noir & blanc) et la liberté offerte par BZERBA (en couleur). Focus sur l&apos;émotion et l&apos;esthétique premium façon publicité Apple.
            </p>
          </div>

          <div>
            <h4 className="section-label mb-3">MUSIQUE / AUDIO</h4>
            <p className="text-sm leading-relaxed text-[var(--bz-gray)]">
              Build-up cinématographique avec ambiance urbaine au début (sans musique). Au passage de la trottinette (5s), transition brutale vers une soundtrack &quot;upbeat&quot; et énergique.
            </p>
          </div>

          <div>
            <h4 className="section-label mb-3">SCRIPT SECONDE PAR SECONDE</h4>
            <div className="space-y-2">
              {REEL_BEATS.map((beat, i) => (
                <motion.div
                  key={beat.time}
                  className="flex gap-4 card-surface p-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="font-mono-tag text-[11px] text-[var(--bz-green-dim)] w-12 shrink-0 pt-0.5">
                    {beat.time}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{beat.text}</p>
                    <p className="text-xs text-[var(--bz-gray)] mt-1">
                      {beat.action}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="section-label mb-3">CALL-TO-ACTION FINAL</h4>
            <p className="text-sm leading-relaxed text-[var(--bz-gray)]">
              &quot;L&apos;été n&apos;attend pas. Télécharge BZERBA.&quot;
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {["#BzerbaSummer", "#RabatRoule", "#BzerbaApp"].map((tag) => (
              <span key={tag} className="pill">{tag}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/* ========== MAIN CONTENT SECTION ========== */
export default function Content() {
  const [tab, setTab] = useState<Tab>("post");

  return (
    <section
      id="contenu"
      className="px-6 md:px-12 py-24 lg:py-32 max-w-6xl mx-auto"
    >
      <Reveal>
        <span className="section-label">PARTIE 2</span>
        <h2 className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold mt-3 mb-4 tracking-tight">
          Campagne &quot;Cet été, on roule&quot;
        </h2>
        <p className="text-[var(--bz-gray)] max-w-2xl mb-12 leading-relaxed">
          Trois formats, une seule promesse : BZERBA comme réponse simple
          à l&apos;été urbain. Naviguez entre les formats ci-dessous.
        </p>
      </Reveal>

      {/* Premium pill tabs */}
      <div className="flex flex-wrap gap-1 mb-12 p-1 bg-black/[0.03] rounded-2xl w-full md:w-fit max-w-full">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative px-4 sm:px-5 py-2.5 rounded-xl font-mono-tag text-[11px] tracking-wide whitespace-nowrap transition-all duration-300 flex-1 md:flex-none ${tab === t.id
              ? "text-[var(--bz-black)]"
              : "text-[var(--bz-gray)] hover:text-[var(--bz-black)]"
              }`}
          >
            {tab === t.id && (
              <motion.div
                layoutId="content-tab-bg"
                className="absolute inset-0 bg-white rounded-xl shadow-sm"
                style={{
                  boxShadow:
                    "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span>{t.icon}</span>
              {t.label.toUpperCase()}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {tab === "post" && <PostMockup />}
          {tab === "stories" && <StoriesMockup />}
          {tab === "reel" && <ReelScript />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
