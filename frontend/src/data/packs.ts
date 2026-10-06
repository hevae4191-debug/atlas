export type PackStep = { title: string; text: string };
export type PackFaq = { question: string; answer: string };

export type Pack = {
  slug: string;
  name: string;
  tagline: string;
  highlighted: boolean;
  // true = textes encore provisoires (bandeau [À CONFIRMER] affiché)
  provisional: boolean;
  audience: string;
  summary: string;
  price: string;
  delay: string;
  features: string[];
  options: string[];
  steps: PackStep[];
  faq: PackFaq[];
};

export const packs: Pack[] = [
  {
    slug: "presence",
    name: "Présence",
    tagline: "Exister en ligne, simplement.",
    highlighted: false,
    provisional: false,
    audience:
      "Restaurants, petites et grandes entreprises, créateurs de contenu, agences de voyage, particuliers.",
    summary:
      "Une infrastructure digitale professionnelle globale, combinant une présence de marque percutante et des outils de gestion automatisés. Des solutions immédiatement opérationnelles, avec un suivi transparent via votre Espace Client dédié ATLAS.",
    price: "25 000 FCFA",
    delay: "3 à 30 jours selon la formule et votre réactivité",
    features: [
      "Analyse des besoins et diagnostic initial de votre présence numérique",
      "Configuration du compte WhatsApp Business professionnel avec catalogue interactif",
      "Création de visuels haute définition et de vidéos courtes optimisées pour vos réseaux sociaux",
      "Mise en place d'outils de gestion simples et d'un formulaire de suivi clients",
      "Accès sécurisé à l'Espace Client pour suivre les étapes et télécharger vos livrables",
            "Gestion du calendrier éditorial, modération et rapport d'analyse mensuel (formules d'accompagnement)",
    ],
    options: [
      "Développements d'architecture web complexe ou intégrations d'IA sur mesure",
      "Budget publicitaire dédié aux campagnes payantes (non inclus)",
      "Noms de domaine personnalisés et hébergements cloud spécifiques (hors forfait)",
      "Maintenance technique prolongée au-delà de la période de garantie offerte",
    ],
    steps: [
      {
        title: "Cadrage et collecte",
        text: "Nous définissons vos objectifs stratégiques et rassemblons l'ensemble des contenus de votre marque.",
      },
      {
        title: "Production et configuration",
        text: "Nos équipes conçoivent vos supports visuels et paramètrent vos outils de gestion.",
      },
      {
        title: "Validation et ajustements",
        text: "Vous examinez les propositions et nous apportons les corrections nécessaires avant le lancement.",
      },
      {
        title: "Déploiement et prise en main",
        text: "Nous mettons vos solutions en ligne et vous formons à l'utilisation de vos nouveaux outils.",
      },
    ],
    faq: [
      {
        question:
          "Puis-je changer de formule ou ajouter des options en cours de route ?",
        answer:
          "Oui, vous pouvez faire évoluer votre offre à tout moment vers le Pack Digital Pro ou solliciter un module sur mesure pour accompagner votre croissance.",
      },
      {
        question: "Comment puis-je suivre l'avancement de mon projet ?",
        answer:
          "Vous disposez d'un identifiant personnel pour vous connecter à votre Espace Client, d'où vous pouvez consulter le calendrier des étapes et télécharger directement vos fichiers.",
      },
      {
        question:
          "Quelle est la différence entre ATLAS et l'agence partenaire HEVAE ML ?",
        answer:
          "ATLAS prend en charge la transformation digitale, la visibilité et le développement web, tandis que HEVAE ML intervient sur les projets d'études.",
      },
    ],
  },
  {
    slug: "visibilite",
    name: "Visibilité",
    tagline:
      "Donnez un coup d'accélérateur à votre image de marque et captivez votre audience sur les réseaux sociaux.",
    highlighted: true,
    provisional: false,
    audience:
      "Boutiques en ligne, salons de coiffure, restaurants, prestataires événementiels, créateurs de contenu et marques en lancement.",
    summary:
      "Vous obtenez un ensemble complet de contenus visuels et vidéo professionnels, prêts à être publiés sur vos réseaux sociaux. Cela vous permet de renforcer immédiatement votre crédibilité et d'attirer de nouveaux prospects.",
    price: "40 000 FCFA",
    delay: "5 à 10 jours ouvrés à compter de la réception des éléments",
    features: [
      "Diagnostic de la ligne éditoriale et définition du style visuel de la marque",
      "Création de 5 visuels haute définition personnalisés",
      "Production de 2 vidéos courtes optimisées (Reels, TikTok ou Stories)",
      "Rédaction de textes accrocheurs et adaptés aux réseaux sociaux",
      "Livraison de tous les médias en haute résolution via l'Espace Client ATLAS",
    ],
    options: [
      "Publication quotidienne et gestion de la communauté sur vos comptes",
      "Modération des messages privés et réponses aux commentaires",
      "Budget publicitaire dédié aux campagnes sponsorisées (Meta Ads), non inclus",
      "Développements web ou outils de gestion avancés",
    ],
    steps: [
      {
        title: "Cadrage et ligne éditoriale",
        text: "Nous définissons l'univers graphique et le ton de vos futurs contenus.",
      },
      {
        title: "Production graphique et vidéo",
        text: "Nos designers et monteurs créent vos visuels et courtes vidéos sur mesure.",
      },
      {
        title: "Validation et révisions",
        text: "Vous examinez les créations sur votre Espace Client et nous apportons les retouches nécessaires.",
      },
      {
        title: "Livraison des livrables",
        text: "Nous mettons à votre disposition l'intégralité des visuels, vidéos et textes prêts à publier.",
      },
    ],
    faq: [
      {
        question:
          "Les contenus sont-ils publiés automatiquement sur mes réseaux sociaux ?",
        answer:
          "Le Pack Visibilité vous fournit tous les visuels, vidéos et textes prêts à publier. Si vous souhaitez qu'ATLAS gère la diffusion et le calendrier, le Pack Digital Pro est la solution adaptée.",
      },
      {
        question:
          "Puis-je choisir le format des visuels (carrousel, story, publication classique) ?",
        answer:
          "Tout à fait, nous adaptons les formats selon les plateformes que vous utilisez en priorité (Instagram, Facebook, TikTok, WhatsApp).",
      },
    ],
  },
  {
    slug: "digital-pro",
    name: "Digital Pro",
    tagline:
      "Déléguez intégralement votre communication digitale et pilotez votre croissance grâce à un accompagnement mensuel clé en main.",
    highlighted: false,
    provisional: false,
    audience:
      "PME, entreprises établies, agences de voyage, cabinets de services, commerçants et structures cherchant une gestion continue sans embaucher en interne.",
    summary:
      "Vous bénéficiez d'une prise en charge mensuelle complète de vos réseaux sociaux et de votre présence en ligne. Vous gagnez un temps précieux tout en recevant un bilan précis de vos performances via l'Espace Client ATLAS.",
    price: "60 000 FCFA / mois",
    delay: "Accompagnement continu sur un cycle mensuel de 30 jours (renouvelable)",
    features: [
      "Établissement et suivi d'un calendrier éditorial mensuel sur mesure",
      "Création et diffusion régulière de visuels, stories et vidéos courtes",
      "Gestion basique des messages entrants et modération des commentaires",
      "Mise à jour et optimisation continue du catalogue WhatsApp Business",
      "Rapport d'analyse des performances et bilan mensuel de visibilité",
      "Accès permanent à l'Espace Client ATLAS pour la validation des contenus et le suivi des résultats",
    ],
    options: [
      "Budget d'achat d'espace publicitaire pour la publicité payante (non inclus)",
      "Développements d'applications complexes ou modèles d'IA sur mesure, sur devis avec notre partenaire HEVAE ML",
      "Shootings photo/vidéo physiques sur le terrain, en supplément selon la localisation",
    ],
    steps: [
      {
        title: "Planification et stratégie",
        text: "Nous élaborons le calendrier éditorial du mois à venir et validons les thématiques.",
      },
      {
        title: "Production et validation",
        text: "Nous créons les visuels et vidéos et vous les soumettons sur l'Espace Client avant publication.",
      },
      {
        title: "Diffusion et animation",
        text: "Nous publions les contenus selon le planning et assurons la modération de vos messages.",
      },
      {
        title: "Analyse et bilan mensuel",
        text: "Nous mesurons l'impact des actions et vous transmettons un rapport d'analyse en fin de mois.",
      },
    ],
    faq: [
      {
        question: "Y a-t-il un engagement sur plusieurs mois pour le Pack Digital Pro ?",
        answer:
          "Non, le Pack Digital Pro est souscrit sur une base mensuelle renouvelable, vous offrant une totale flexibilité.",
      },
      {
        question:
          "Puis-je valider les publications avant qu'elles soient mises en ligne ?",
        answer:
          "Oui, l'ensemble du calendrier et des visuels vous est soumis sur votre Espace Client pour approbation avant chaque diffusion.",
      },
    ],
  },
];

export function getPack(slug: string): Pack | undefined {
  return packs.find((p) => p.slug === slug);
}