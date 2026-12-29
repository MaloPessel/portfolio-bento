export type Project = {
  name: string
  description: string
  stack: string
  /** Dépôt GitHub public. Absent pour un dépôt privé (projet perso privé ou projet d'école). */
  href?: string
  /** URL du site déployé, quand il y en a un : affiché à côté du code source. */
  liveHref?: string
  /** Mention affichée à côté des liens : dépôt non public, projet ETNA ou universitaire. */
  note?: string
  /** Projet réalisé dans le cadre des études : affiché sous « Projets d'école ». */
  school?: boolean
  /** Capture d'écran (dans public/projects/, 1120×700). Présente = projet mis en avant, affiché en grand. */
  image?: string
}

/**
 * Travail en entreprise, affiché en tête de la section Projets. Uniquement des
 * faits déjà présents dans le parcours : ni chiffre, ni client, ni détail interne.
 */
export const companyWork = {
  name: "Pipelines de données chez Polynom",
  description:
    "En stage : traitement de données dans des pipelines, amélioration de la qualité (typage, déduplication), investigation de jobs BigQuery, Python et Talend. En alternance : pipelines, analyse et qualité des données.",
  stack: "Python · SQL · BigQuery · Talend",
}

export const projects: Project[] = [
  {
    name: "Diagonale du vide",
    description:
      "Diagnostic territorial à partir de sa position : géolocalisation, recherche de commune via l'API Adresse, carte de France projetée en SVG maison, verdict partageable par URL.",
    stack: "React 19 · TypeScript · Tailwind v4 · shadcn/ui",
    href: "https://github.com/MaloPessel/diagonale-du-vide",
    liveHref: "https://diagonale-du-vide.netlify.app",
    image: "/projects/diagonale-du-vide.webp",
  },
  {
    name: "Le jeu du Killer",
    description:
      "Jeu de soirée multijoueur sur téléphone : salons rejoints par code, attribution des cibles et des missions, éliminations à confirmer, règles de sécurité testées.",
    stack: "JavaScript · Firebase Realtime DB · App Check · Playwright",
    href: "https://github.com/MaloPessel/killer-game",
    liveHref: "https://killer-game-sap.netlify.app",
    image: "/projects/killer.webp",
  },
  {
    name: "Le Silence",
    description:
      "Jeu web narratif de survie : le joueur garde un groupe réfugié dans une mine fermée depuis 1958. Scénario, plan et décisions de conception documentés.",
    stack: "TypeScript · Phaser · Preact · Vitest · GitHub Actions",
    liveHref: "https://le-silence.netlify.app",
    note: "Dépôt privé · en cours",
    image: "/projects/le-silence.webp",
  },
  {
    name: "50/50",
    description:
      "Jeu de vote multijoueur en temps réel : salles partagées, joueurs synchronisés en direct, gestion des déconnexions et effets sonores.",
    stack: "JavaScript · Firebase Realtime DB · Auth · Web Audio",
    href: "https://github.com/MaloPessel/50_50_game",
    liveHref: "https://50-50-game.netlify.app",
  },
  {
    name: "Yogatoroute",
    description:
      "Web app de pauses guidées sur l'aire d'autoroute : respiration, étirements, minuteur, audio, interface bilingue.",
    stack: "JavaScript · HTML · CSS · i18n",
    href: "https://github.com/MaloPessel/yogatoroute",
    liveHref: "https://yogatoroute.netlify.app",
  },
  {
    name: "Compose ton vote",
    description:
      "Application de vote en microservices : cinq conteneurs sur trois réseaux isolés, votes en file Redis, worker Java vers PostgreSQL, résultats en direct.",
    stack:
      "Docker Compose · Flask · Redis · Java · PostgreSQL · Node · Socket.io",
    note: "Projet ETNA · dépôt école",
    school: true,
  },
  {
    name: "Trois frameworks front",
    description:
      "Un gestionnaire de tâches en Vue 3, un blog en React et un mini-CRM en Angular : composants, routing, formulaires validés et persistance locale.",
    stack: "Vue 3 · React · Angular · TypeScript · Vitest",
    note: "Projets ETNA · dépôts école",
    school: true,
  },
  {
    name: "Deep Ocean",
    description:
      "Jeu de stratégie en temps réel en Java : architecture MVC, unités et ressources pilotées par des threads concurrents.",
    stack: "Java · Swing · Concurrence",
    href: "https://github.com/MaloPessel/deep-ocean",
    note: "Projet universitaire · en groupe",
    school: true,
  },
]
