# BZERBA × Saad Bouhamou — Etude de cas interactive

Landing page Next.js construite pour repondre au cas pratique BZERBA
sous forme d'experience interactive plutot que de PDF statique.

## Installation et lancement

```bash
npm install
npm run dev
```

Ouvrez ensuite http://localhost:3000

## Build de production

```bash
npm run build
npm run start
```

## Structure du projet

```
app/
  layout.tsx       -> structure HTML globale + metadonnees
  page.tsx          -> assemble toutes les sections dans l'ordre
  globals.css       -> tokens de design (couleurs, typographie)
components/
  Hero.tsx          -> ecran d'intro
  Audit.tsx         -> Partie 1 : forces / faiblesses / actions
  Content.tsx       -> Partie 2 : Post / Stories / Reel (onglets)
  Community.tsx     -> Partie 3 : gestion de communaute (chat bubbles)
  AIStrategy.tsx    -> Partie 4 : plan IA (tableau outils/usages/limites)
  Vision.tsx        -> Partie 5 : vision personnelle
  BonusAndCTA.tsx   -> bonus + bloc de contact final
  Reveal.tsx        -> wrapper d'animation reutilisable (Framer Motion)
  RouteProgress.tsx -> barre de progression (signature visuelle)
```

## Personnaliser le contenu

Tous les textes sont en dur dans chaque composant (pas de CMS), pour
rester simple. Pour modifier un texte :

1. Ouvrez le fichier du composant correspondant a la section.
2. Cherchez la chaine de texte a changer (elles sont regroupees en
   constantes en haut de chaque fichier, ex: FORCES, CASES, AI_ROWS).
3. Sauvegardez -- npm run dev recharge automatiquement.

## Polices

Le projet utilise des polices systeme par defaut (pas de Google Fonts)
pour fonctionner sans connexion reseau au moment du build. Pour
retrouver l'identite visuelle prevue a l'origine (Space Grotesk / Inter
/ JetBrains Mono), une fois sur votre machine avec acces internet,
remplacez app/layout.tsx pour importer next/font/google (Space_Grotesk,
Inter, JetBrains_Mono), et remettez les variables correspondantes dans
globals.css (--font-display, --font-body, --font-mono).

## Deploiement rapide (gratuit)

Le plus simple : vercel.com -- connectez votre compte GitHub, importez
ce dossier comme repo, cliquez "Deploy". Vous obtenez une URL publique
en moins de 2 minutes, ideale pour l'envoyer a BZERBA au lieu d'un fichier.
