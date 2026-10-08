export const COMPANY = {
  name: "ATLAS",
  form: "Entreprise individuelle",
  address: "Point G, Bamako, Mali",
  email: "atlasfoundation@gmail.com",
  phone: "+223 70 51 87 51",
  manager: "A. TRAORE",
  rccm: "", // à compléter
  nif: "", // à compléter
  host: "", // à compléter à la mise en ligne
};

const TBD = "[À COMPLÉTER]";
export const show = (v: string) => v.trim() || TBD;

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  intro: string;
  sections: LegalSection[];
};

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "mentions-legales",
    title: "Mentions légales",
    intro: "Informations légales relatives au site ATLAS.",
    sections: [
      {
        title: "Éditeur du site",
        items: [
          `Nom : ${COMPANY.name}`,
          `Forme juridique : ${COMPANY.form}`,
          `Siège : ${COMPANY.address}`,
          `Email : ${COMPANY.email}`,
          `Téléphone : ${COMPANY.phone}`,
          `Responsable de la publication : ${COMPANY.manager}`,
          `RCCM : ${show(COMPANY.rccm)}`,
          `NIF : ${show(COMPANY.nif)}`,
        ],
      },
      {
        title: "Hébergement",
        paragraphs: [
          `Hébergeur du site : ${show(COMPANY.host)}`,
        ],
      },
      {
        title: "Propriété intellectuelle",
        paragraphs: [
          "Les textes, logos, visuels et éléments graphiques du site sont la propriété d'ATLAS ou de leurs auteurs. Toute reproduction sans autorisation écrite est interdite.",
        ],
      },
      {
        title: "Partenaires et liens externes",
        paragraphs: [
          "ATLAS est une entité distincte de MMD FARAFINNA YIRIWA, de HEVAE ML et de Heva Billets, avec lesquelles elle est en partenariat. Chaque entité reste responsable de ses propres services et de son propre site.",
          "Le site peut contenir des liens vers des sites tiers. ATLAS n'est pas responsable de leur contenu.",
        ],
      },
      {
        title: "Responsabilité",
        paragraphs: [
          "ATLAS s'efforce de fournir des informations exactes et à jour, sans garantie d'exhaustivité. Le site peut être interrompu pour maintenance.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Le site et ses conditions d'utilisation sont soumis au droit malien. En cas de litige, les tribunaux compétents de Bamako sont saisis, après tentative de règlement amiable.",
        ],
      },
    ],
  },
  {
    slug: "confidentialite",
    title: "Politique de confidentialité",
    intro:
      "Cette page explique quelles données personnelles ATLAS collecte, pourquoi, et quels sont vos droits.",
    sections: [
      {
        title: "Responsable du traitement",
        paragraphs: [
          `${COMPANY.name}, ${COMPANY.form}, ${COMPANY.address}. Contact : ${COMPANY.email}.`,
        ],
      },
      {
        title: "Données collectées",
        items: [
          "Formulaire de contact : nom, adresse email, message, et le pack choisi s'il y en a un.",
          "Compte client : nom, adresse email et mot de passe (conservé uniquement sous forme chiffrée, jamais en clair).",
          "Espace Client : projets, étapes, livrables, factures et tickets de support qui vous concernent.",
          "Commandes de la boutique : elles passent par WhatsApp. Les informations que vous y envoyez sont traitées selon les conditions de WhatsApp.",
        ],
      },
      {
        title: "Pourquoi ces données",
        items: [
          "Répondre à vos demandes de contact.",
          "Créer et gérer votre compte et votre Espace Client.",
          "Réaliser les prestations, émettre et suivre les factures.",
          "Assurer la sécurité du site (par exemple limiter les tentatives de connexion répétées).",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "Le site utilise un seul cookie, strictement nécessaire à la connexion à votre Espace Client. Il est inaccessible aux scripts de la page et expire au bout de 24 heures. Le site n'utilise ni cookie publicitaire ni outil de suivi publicitaire.",
        ],
      },
      {
        title: "Qui peut voir vos données",
        paragraphs: [
          "L'équipe d'ATLAS, dans la limite de ses missions, et l'hébergeur technique du site. Vos données ne sont pas vendues. Les projets, factures et fichiers d'un client ne sont visibles que par ce client et par l'administration d'ATLAS.",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: [
          "[À CONFIRMER] Les messages de contact et les données de compte sont conservés le temps nécessaire à la relation commerciale, puis supprimés ou archivés selon une durée à fixer par ATLAS. Les factures sont conservées selon les obligations comptables applicables.",
        ],
      },
      {
        title: "Vos droits",
        paragraphs: [
          `Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression en écrivant à ${COMPANY.email}. ATLAS répond dans un délai raisonnable.`,
          "[À VÉRIFIER avec un juriste] La protection des données personnelles au Mali est encadrée par la loi n° 2013-015 du 21 mai 2013 et contrôlée par l'APDP (Autorité de Protection des Données à caractère Personnel). Vous pouvez aussi vous adresser à cette autorité.",
        ],
      },
      {
        title: "Sécurité",
        paragraphs: [
          "ATLAS met en œuvre des mesures raisonnables : mots de passe chiffrés, connexion par cookie protégé, limitation des tentatives de connexion et accès restreint aux données. Aucune mesure ne garantit une sécurité absolue.",
        ],
      },
      {
        title: "Modifications",
        paragraphs: [
          "Cette politique peut évoluer. La version en vigueur est celle publiée sur cette page.",
        ],
      },
    ],
  },
  {
    slug: "conditions",
    title: "Conditions d'utilisation",
    intro:
      "Règles applicables à l'utilisation du site, de la boutique et de l'Espace Client ATLAS.",
    sections: [
      {
        title: "Objet",
        paragraphs: [
          "Ces conditions encadrent l'utilisation du site ATLAS et des services proposés : packs de visibilité, services créatifs, boutique et Espace Client.",
        ],
      },
      {
        title: "Services et tarifs",
        paragraphs: [
          "Les services, contenus, délais et tarifs affichés sont ceux en vigueur au moment de la consultation. Les services sur devis font l'objet d'une proposition écrite à valider avant le début du travail.",
          "Le budget publicitaire, les noms de domaine et les frais externes ne sont pas inclus, sauf mention contraire.",
        ],
      },
      {
        title: "Commandes de la boutique",
        paragraphs: [
          "Les commandes se font par WhatsApp. Une commande n'est ferme qu'après confirmation par ATLAS du produit, du prix, de la disponibilité et des modalités de livraison ou de retrait.",
          "[À CONFIRMER] Modalités de paiement, de livraison, de retour et de garantie des produits.",
        ],
      },
      {
        title: "Espace Client",
        items: [
          "Vous êtes responsable de la confidentialité de votre mot de passe.",
          "Vous vous engagez à fournir des informations exactes.",
          "ATLAS peut suspendre un compte en cas d'usage frauduleux ou abusif.",
        ],
      },
      {
        title: "Livrables et propriété intellectuelle",
        paragraphs: [
          "[À CONFIRMER] Les droits d'utilisation des créations livrées (logos, visuels, vidéos) sont transmis au client après paiement intégral, sauf accord écrit contraire. ATLAS peut citer la réalisation dans son portfolio avec l'accord du client.",
        ],
      },
      {
        title: "Contenus fournis par le client",
        paragraphs: [
          "Le client garantit qu'il détient les droits sur les textes, images, logos et marques qu'il fournit, et qu'ils ne portent atteinte à aucun droit de tiers.",
        ],
      },
      {
        title: "Responsabilité",
        paragraphs: [
          "ATLAS est tenue d'une obligation de moyens. Elle ne garantit pas de résultats commerciaux précis (nombre d'abonnés, de ventes, etc.). Sa responsabilité est limitée au montant payé pour la prestation concernée, dans la mesure permise par la loi.",
        ],
      },
      {
        title: "Droit applicable",
        paragraphs: [
          "Ces conditions sont soumises au droit malien. En cas de litige, les parties recherchent d'abord une solution amiable, à défaut les tribunaux compétents de Bamako sont saisis.",
        ],
      },
    ],
  },
];

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return LEGAL_DOCS.find((d) => d.slug === slug);
}