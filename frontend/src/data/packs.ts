export type PackStep = { title: string; text: string };
export type PackFaq = { question: string; answer: string };

export type Pack = {
  slug: string;
  name: string;
  tagline: string;
  highlighted: boolean;
  audience: string;
  summary: string;
  price: string;
  delay: string;
  features: string[];
  options: string[];
  steps: PackStep[];
  faq: PackFaq[];
};

// Tous les textes ci-dessous sont PROVISOIRES.
// Remplacez-les par vos vraies offres, puis supprimez le marqueur
// d'avertissement dans la page de détail.
export const packs: Pack[] = [
  {
    slug: "presence",
    name: "Présence",
    tagline: "Exister en ligne, simplement.",
    highlighted: false,
    audience:
      "Artisans, commerces et indépendants qui n'ont pas encore de site et veulent une vitrine professionnelle.",
    summary:
      "Un site vitrine soigné, adapté au mobile, qui présente votre activité et permet à vos clients de vous contacter.",
    price: "Sur devis",
    delay: "2 à 3 semaines",
    features: [
      "Site vitrine de 3 à 5 pages",
      "Design adapté au téléphone et à l'ordinateur",
      "Formulaire de contact",
      "Mise en ligne incluse",
    ],
    options: ["Nom de domaine", "Rédaction des textes", "Photos professionnelles"],
    steps: [
      { title: "Échange", text: "Nous définissons ensemble vos besoins." },
      { title: "Maquette", text: "Vous validez le design avant le développement." },
      { title: "Développement", text: "Nous construisons votre site." },
      { title: "Mise en ligne", text: "Publication et prise en main." },
    ],
    faq: [
      {
        question: "Puis-je modifier mon site ensuite ?",
        answer: "À définir : modalités de modification après livraison.",
      },
      {
        question: "Le nom de domaine est-il inclus ?",
        answer: "À définir : inclus ou en option.",
      },
    ],
  },
  {
    slug: "visibilite",
    name: "Visibilité",
    tagline: "Se faire trouver et remarquer.",
    highlighted: true,
    audience:
      "Entreprises qui ont déjà une présence en ligne et veulent attirer davantage de clients.",
    summary:
      "Tout le pack Présence, plus un travail de référencement et d'animation des réseaux sociaux.",
    price: "Sur devis",
    delay: "3 à 5 semaines",
    features: [
      "Tout le pack Présence",
      "Référencement naturel (SEO) de base",
      "Gestion de vos réseaux sociaux",
      "Suivi des statistiques de visite",
    ],
    options: ["Campagnes publicitaires", "Création de contenus supplémentaires"],
    steps: [
      { title: "Audit", text: "Analyse de votre situation en ligne." },
      { title: "Stratégie", text: "Plan d'action et calendrier de contenus." },
      { title: "Mise en œuvre", text: "Optimisation et publications." },
      { title: "Bilan", text: "Rapport de résultats et ajustements." },
    ],
    faq: [
      {
        question: "Quand verrai-je des résultats ?",
        answer: "À définir : délais habituels de résultats.",
      },
      {
        question: "L'accompagnement est-il mensuel ?",
        answer: "À définir : formule ponctuelle ou mensuelle.",
      },
    ],
  },
  {
    slug: "digital-pro",
    name: "Digital Pro",
    tagline: "Une solution complète, sur mesure.",
    highlighted: false,
    audience:
      "Entreprises qui veulent un outil sur mesure : application web, espace client, automatisations.",
    summary:
      "Une solution complète conçue pour votre activité, avec un accompagnement prioritaire.",
    price: "Sur devis",
    delay: "À définir selon le projet",
    features: [
      "Tout le pack Visibilité",
      "Application web sur mesure",
      "Espace client dédié",
      "Accompagnement prioritaire",
    ],
    options: ["Automatisations et agent IA", "Maintenance et évolutions"],
    steps: [
      { title: "Cadrage", text: "Cartographie de vos besoins et cahier des charges." },
      { title: "Conception", text: "Maquettes et architecture technique." },
      { title: "Développement", text: "Réalisation par étapes avec points réguliers." },
      { title: "Recette", text: "Tests, formation et déploiement." },
    ],
    faq: [
      {
        question: "Comment est fixé le prix ?",
        answer: "À définir : méthode de chiffrage d'un projet sur mesure.",
      },
      {
        question: "Puis-je suivre l'avancement ?",
        answer:
          "Oui, via l'Espace Client : étapes, livrables et tickets de support.",
      },
    ],
  },
];

export function getPack(slug: string): Pack | undefined {
  return packs.find((p) => p.slug === slug);
}