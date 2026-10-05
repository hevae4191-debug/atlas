export type ProjectStatus = "en_cours" | "termine" | "en_attente";
export type StepStatus = "termine" | "en_cours" | "a_venir";
export type DeliverableKind = "pdf" | "xlsx" | "zip" | "link";

export type Step = {
  title: string;
  status: StepStatus;
  progress: number;
};

export type Deliverable = {
  name: string;
  kind: DeliverableKind;
  size?: string;
  isInvoice?: boolean;
  href?: string;
};

export type Project = {
  id: string;
  title: string;
  client: string;
  service: string;
  status: ProjectStatus;
  statusLabel: string;
  progress: number;
  dates: { label: string; value: string }[];
  steps: Step[];
  deliverables: Deliverable[];
};

export const projects: Project[] = [
  {
    id: "lumina-horizon",
    title: "Refonte Plateforme Web High-Tech & Espace Client",
    client: "Lumina Retail / Groupe Horizon",
    service: "Développement Sur-Mesure & Architecture Web",
    status: "en_cours",
    statusLabel: "En cours",
    progress: 75,
    dates: [
      { label: "Début", value: "10 Février" },
      { label: "Livraison estimée", value: "25 Mars" },
    ],
    steps: [
      {
        title: "Audit technique & Maquette UX/UI Figma",
        status: "termine",
        progress: 100,
      },
      {
        title: "Développement Frontend Next.js & Animations Framer Motion",
        status: "termine",
        progress: 100,
      },
      {
        title: "Déploiement Backend Python FastAPI & Base PostgreSQL",
        status: "en_cours",
        progress: 60,
      },
      {
        title: "Recette, Tests de charge & Déploiement Docker sur Serveur Ubuntu",
        status: "a_venir",
        progress: 0,
      },
    ],
    deliverables: [
      { name: "Audit_Architecture_et_UX.pdf", kind: "pdf", size: "4.2 Mo" },
      {
        name: "Charte_Graphique_ATLAS_Design.pdf",
        kind: "pdf",
        size: "8.1 Mo",
      },
      { name: "Lien_Maquettes_Figma_Interactives", kind: "link" },
      {
        name: "Facture_Acompte_40%_AC-2024-08.pdf",
        kind: "pdf",
        size: "1.1 Mo",
        isInvoice: true,
      },
    ],
  },
  {
    id: "innogestion-ia",
    title: "Automatisation des Procédures & Agent IA (Synergie HEVAE ML)",
    client: "InnoGestion / Cabinet Consult",
    service: "Solution IA & Workflows Automatisés",
    status: "termine",
    statusLabel: "Livré & Validé",
    progress: 100,
    dates: [
      { label: "Début", value: "15 Janvier" },
      { label: "Clôture", value: "28 Février" },
    ],
    steps: [
      {
        title: "Cartographie des processus métiers & spécifications",
        status: "termine",
        progress: 100,
      },
      {
        title: "Entraînement des modèles NLP & API Python",
        status: "termine",
        progress: 100,
      },
      {
        title: "Intégration WhatsApp Business API & Dashboard Admin",
        status: "termine",
        progress: 100,
      },
      {
        title: "Formation des équipes client & Recette finale",
        status: "termine",
        progress: 100,
      },
    ],
    deliverables: [
      {
        name: "Documentation_Technique_API_FastAPI.pdf",
        kind: "pdf",
        size: "2.8 Mo",
      },
      { name: "Manuel_Utilisation_Agent_IA.pdf", kind: "pdf", size: "5.5 Mo" },
      {
        name: "Rapport_de_Conformite_Procedures_HEVAE_ML.pdf",
        kind: "pdf",
        size: "3.0 Mo",
      },
      {
        name: "Facture_Solde_100%_AC-2024-02.pdf",
        kind: "pdf",
        size: "1.0 Mo",
        isInvoice: true,
      },
    ],
  },
  {
    id: "boutique-prestige",
    title: "Pack Digital Pro & Catalogue Interactif",
    client: "Boutique Prestige",
    service: "Stratégie de Visibilité & Gestion",
    status: "en_cours",
    statusLabel: "En cours · Formule Mensuelle",
    progress: 40,
    dates: [{ label: "Mois en cours", value: "Mars" }],
    steps: [
      {
        title: "Structuration WhatsApp Business & Catalogue Produits",
        status: "termine",
        progress: 100,
      },
      {
        title: "Production du Pack Visuels & Réseaux Sociaux du mois",
        status: "termine",
        progress: 100,
      },
      {
        title: "Lancement des Campagnes & Automatisation des réponses",
        status: "en_cours",
        progress: 50,
      },
      {
        title: "Rapport d'Analyse des Performances Mensuelles",
        status: "a_venir",
        progress: 0,
      },
    ],
    deliverables: [
      { name: "Calendrier_Editorial_Mars.xlsx", kind: "xlsx", size: "1.5 Mo" },
      {
        name: "Pack_Visuels_HD_Reseaux_Sociaux.zip",
        kind: "zip",
        size: "45 Mo",
      },
      {
        name: "Configuration_Catalogue_WhatsApp.pdf",
        kind: "pdf",
        size: "2.0 Mo",
      },
    ],
  },
];