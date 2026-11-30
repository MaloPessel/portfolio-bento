export type Step = {
  role: string
  when: string
  description: string
  /** Étiquette affichée à côté du titre : « En cours », « À venir ». */
  status?: string
}

export const education: Step[] = [
  {
    role: "Bachelor Intelligence Artificielle",
    when: "3e année · oct. 2026 – 2027 · ETNA, Ivry-sur-Seine",
    description:
      "Bac+3, en alternance chez Polynom. Programmation système en C, réseaux, sécurité web, PHP, conteneurs, bases de données, mise en production DevOps, avec 20 % de spécialisation IA.",
    status: "En cours",
  },
  {
    role: "MSc Intelligence Artificielle & Big Data",
    when: "2027 – 2029 · ETNA, Ivry-sur-Seine",
    description:
      "Bac+5, en alternance sur 24 mois : deep learning, pipelines de données, MLOps, gouvernance des données, infrastructure automatisée, Kubernetes et cloud.",
    status: "À venir",
  },
  {
    role: "Licence Informatique — L1 et L2 validées",
    when: "2021 – 2026 · Université Paris-Saclay, Orsay",
    description:
      "Algorithmique, structures de données, programmation objet et fonctionnelle, bases de données, fondements de la data science et du ML, sécurité informatique.",
  },
]

export const experience: Step[] = [
  {
    role: "Apprenti DevOps – data engineering & développement web",
    status: "En cours",
    when: "Depuis sept. 2026 · Polynom, Rueil-Malmaison",
    description:
      "Dans la continuité de mon stage, un poste polyvalent : pipelines de données (Python, BigQuery, Talend), analyse et qualité des données, et développement web front-end et back-end.",
  },
  {
    role: "CDD Data Scientist / Data Engineer",
    when: "Juil. 2026 · Polynom, Rueil-Malmaison",
    description:
      "Contrat d’un mois à la suite du stage, avant le début de l’alternance.",
  },
  {
    role: "Stagiaire Data Scientist / Data Engineer",
    when: "Janv. 2026 – juin 2026 · Polynom, Rueil-Malmaison",
    description:
      "Traitement de données dans des pipelines, amélioration de la qualité (typage, déduplication), investigation de jobs BigQuery, Python et Talend.",
  },
  {
    role: "Vendeur charcuterie / fromagerie",
    when: "Janv. 2024 – déc. 2025 · Carrefour, Les Ulis",
    description:
      "Relation client, gestion des stocks, rigueur et respect des normes d’hygiène.",
  },
]
