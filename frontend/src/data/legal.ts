export const COMPANY = {
  name: "ATLAS",
  form: "Entreprise individuelle",
  address: "Point G, Bamako, Mali",
  email: "atlasfoundation@gmail.com",
  phone: "+223 70 51 87 51",
  manager: "A. TRAORE",
  rccm: "2010.B.05.31.015 SIKASSO",
  nif: "031003642Y",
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
        paragraphs: [`Hébergeur du site : ${show(COMPANY.host)}`],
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
          "Compte : nom, adresse email et mot de passe (conservé uniquement sous forme chiffrée, jamais en clair).",
          "Espace Client : projets, étapes, livrables, factures et tickets de support qui vous concernent.",
          "Témoignages : nom, activité facultative, note et texte, publiés uniquement avec votre accord.",
          "Freelances : nom affiché, ville, compétences, présentation, numéro de téléphone ou WhatsApp, prestations proposées.",
          "Commandes de la marketplace : description du besoin, fichiers livrés, statut de paiement, avis.",
          "Commandes de la boutique : elles passent par WhatsApp. Les informations que vous y envoyez sont traitées selon les conditions de WhatsApp.",
        ],
      },
      {
        title: "Pourquoi ces données",
        items: [
          "Répondre à vos demandes de contact.",
          "Créer et gérer votre compte et votre Espace Client.",
          "Réaliser les prestations, émettre et suivre les factures.",
          "Mettre en relation clients et freelances, suivre les commandes et les paiements.",
          "Assurer la sécurité du site (par exemple limiter les tentatives de connexion répétées).",
        ],
      },
      {
        title: "Ce qui est visible par les autres",
        items: [
          "Sur la vitrine des freelances : votre nom affiché, votre ville, votre présentation, vos prestations, votre note moyenne et le nombre d'avis. Votre numéro de téléphone n'est jamais affiché publiquement : seul ATLAS le voit.",
          "Un freelance voit le nom du client qui lui passe commande, mais pas son adresse email.",
          "Les fichiers livrés ne sont accessibles qu'au client, au freelance concerné et à l'administration d'ATLAS.",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "Le site utilise un seul cookie, strictement nécessaire à la connexion à votre compte. Il est inaccessible aux scripts de la page et expire au bout de 24 heures. Le site n'utilise ni cookie publicitaire ni outil de suivi publicitaire.",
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
          "[À CONFIRMER] Les messages de contact et les données de compte sont conservés le temps nécessaire à la relation commerciale, puis supprimés ou archivés selon une durée à fixer par ATLAS. Les factures et les justificatifs de paiement sont conservés selon les obligations comptables applicables.",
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
      "Règles applicables à l'utilisation du site, de la boutique, de l'Espace Client et de la marketplace de freelances ATLAS.",
    sections: [
      {
        title: "Objet",
        paragraphs: [
          "Ces conditions encadrent l'utilisation du site ATLAS et des services proposés : packs de visibilité, services créatifs, boutique, Espace Client et marketplace de freelances.",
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
        title: "Compte et Espace Client",
        items: [
          "Vous êtes responsable de la confidentialité de votre mot de passe.",
          "Vous vous engagez à fournir des informations exactes.",
          "ATLAS peut suspendre un compte en cas d'usage frauduleux ou abusif.",
        ],
      },
      {
        title: "Livrables et propriété intellectuelle (services ATLAS)",
        paragraphs: [
          "[À CONFIRMER] Les droits d'utilisation des créations livrées par ATLAS (logos, visuels, vidéos) sont transmis au client après paiement intégral, sauf accord écrit contraire. ATLAS peut citer la réalisation dans son portfolio avec l'accord du client.",
        ],
      },
      {
        title: "Contenus fournis par le client",
        paragraphs: [
          "Le client garantit qu'il détient les droits sur les textes, images, logos et marques qu'il fournit, et qu'ils ne portent atteinte à aucun droit de tiers.",
        ],
      },
      {
        title: "Marketplace de freelances : rôle d'ATLAS",
        paragraphs: [
          "La marketplace met en relation des clients avec des créatifs indépendants (designers, graphistes). Les freelances ne sont ni salariés ni représentants d'ATLAS : chacun travaille à son compte et reste responsable de ses prestations, de ses déclarations et de ses impôts.",
          "[À VÉRIFIER avec un juriste] ATLAS intervient comme intermédiaire : elle valide les profils, encaisse le paiement du client et le reverse au freelance après validation de la livraison. Le cadre légal applicable à cette activité doit être confirmé avant ouverture au public.",
        ],
      },
      {
        title: "Marketplace : prestations, prix et commission",
        items: [
          "Les prestations sont proposées par niveaux : Essentiel (à partir de 3 000 FCFA), Standard (à partir de 5 000 FCFA) et Premium (à partir de 10 000 FCFA).",
          "Le prix affiché est celui payé par le client. ATLAS prélève une commission de 5 % sur ce prix. Le freelance reçoit le reste.",
          "Un profil freelance doit être validé par ATLAS avant de pouvoir publier. ATLAS peut refuser ou retirer un profil ou une prestation sans préavis en cas de non-respect de ces conditions.",
        ],
      },
      {
        title: "Marketplace : déroulement d'une commande",
        items: [
          "Le client décrit son besoin. Le freelance accepte ou refuse la commande.",
          "Après acceptation, ATLAS contacte le client pour le paiement (Orange Money ou Moov Money, à confirmer). Le freelance ne commence le travail et ne livre qu'après confirmation du paiement par ATLAS.",
          "Le freelance livre un fichier dans l'application. Le client examine la livraison et la valide.",
          "[À CONFIRMER] Si le client ne réagit pas dans un délai à fixer par ATLAS après la livraison, celle-ci peut être considérée comme validée.",
          "Après validation, ATLAS verse au freelance le prix moins la commission.",
          "Seul le client ayant commandé peut laisser un avis, une fois la livraison validée.",
        ],
      },
      {
        title: "Marketplace : annulation, remboursement et litiges",
        paragraphs: [
          "[À CONFIRMER] Une commande peut être annulée par ATLAS en cas de désaccord, d'inactivité ou de non-respect des conditions. Si le paiement a déjà été encaissé, il est remboursé au client dans les conditions que fixera ATLAS. Les litiges sont d'abord traités à l'amiable par ATLAS, qui peut proposer une retouche, un remboursement partiel ou total.",
        ],
      },
      {
        title: "Marketplace : propriété intellectuelle des créations",
        paragraphs: [
          "Le freelance garantit que ses créations sont originales et ne violent aucun droit de tiers (images, polices, logos, marques, musiques). Il n'utilise pas de contenus protégés sans autorisation.",
          "[À CONFIRMER avec un juriste] Les droits d'utilisation de la création livrée sont cédés au client après paiement intégral de la commande, pour les usages convenus dans la description de la prestation. Le freelance peut présenter la réalisation dans son portfolio, sauf demande contraire du client.",
        ],
      },
      {
        title: "Marketplace : contenus interdits",
        items: [
          "Contenus illégaux, haineux, violents, pornographiques ou portant atteinte à la dignité des personnes.",
          "Contrefaçons et usurpation de marques ou d'identités.",
          "Échange de coordonnées pour contourner la plateforme et éviter la commission.",
          "Faux avis ou manipulation des notes.",
        ],
      },
      {
        title: "Responsabilité",
        paragraphs: [
          "ATLAS est tenue d'une obligation de moyens. Elle ne garantit pas de résultats commerciaux précis (nombre d'abonnés, de ventes, etc.). Sa responsabilité est limitée au montant payé pour la prestation concernée, dans la mesure permise par la loi.",
          "Pour la marketplace, ATLAS n'est pas partie au contrat de création entre le client et le freelance. Elle n'est pas responsable de la qualité artistique d'une création, mais s'engage à traiter les réclamations de bonne foi.",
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