export type Creative = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  price: string;
  delay: string;
  features: string[];
};

// Tous ces textes sont PROVISOIRES : prix, délais et contenus à confirmer.
export const CREATIVE_PROVISIONAL = false;

export const creatives: Creative[] = [
  {
    slug: "logo",
    name: "Création de logo",
    tagline: "Une identité visuelle qui vous ressemble.",
    summary:
      "Nous concevons le logo de votre entreprise ou de votre marque, à partir de votre activité et de vos goûts.",
    price: "Sur devis",
    delay: "Précisé dans le devis",
    features: [
      "Échange pour comprendre votre activité et votre univers",
      "Plusieurs propositions de logo",
      "Retouches après votre retour",
      "Fichiers livrés en haute définition",
    ],
  },
  {
    slug: "affiche",
    name: "Affiches publicitaires",
    tagline: "Des affiches qui attirent le regard.",
    summary:
      "Conception d'affiches pour vos promotions, événements et lancements, prêtes pour l'impression ou les réseaux sociaux.",
    price: "Sur devis",
    delay: "À confirmer",
    features: [
      "Conception selon votre message et votre cible",
      "Format adapté à l'impression ou aux réseaux sociaux",
      "Retouches après votre retour",
      "Fichiers livrés en haute définition",
    ],
  },
  {
    slug: "flyers",
    name: "Flyers",
    tagline: "Un support simple pour faire connaître votre offre.",
    summary:
      "Création de flyers recto ou recto-verso pour présenter vos services, vos produits ou vos événements.",
    price: "Sur devis",
    delay: "À confirmer",
    features: [
      "Mise en page soignée, recto ou recto-verso",
      "Textes et visuels adaptés à votre activité",
      "Retouches après votre retour",
      "Fichiers prêts pour l'impression",
    ],
  },
  {
    slug: "filtres-snapchat",
    name: "Filtres Snapchat",
    tagline: "Faites parler de votre marque sur Snapchat.",
    summary:
      "Création de filtres Snapchat aux couleurs de votre marque ou de votre événement.",
    price: "Sur devis",
    delay: "À confirmer",
    features: [
      "Conception visuelle du filtre à l'image de votre marque",
      "Adaptation au format demandé par Snapchat",
      "Accompagnement pour la publication (la validation finale revient à Snapchat)",
    ],
  },
  {
    slug: "imprimerie",
    name: "Services d'imprimerie",
    tagline: "De la création à l'impression.",
    summary:
      "Impression de vos supports : flyers, affiches, cartes de visite et autres supports de communication.",
    price: "Sur devis",
    delay: "À confirmer",
    features: [
      "Choix du format et du support",
      "Devis avant impression",
      "Impression de vos supports",
      "Retrait ou livraison selon votre devis",
    ],
  },
];

export function getCreative(slug: string): Creative | undefined {
  return creatives.find((c) => c.slug === slug);
}