export type AITool = {
  id: string;
  name: string;
  category: "Assistants IA" | "Automatisation" | "Modèles & communauté";
  summary: string;
  access: string;
  officialUrl: string;
};

export const aiTools: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "Assistants IA",
    summary: "Assistant conversationnel pour la rédaction, l’analyse, l’apprentissage et les tâches créatives.",
    access: "Service tiers",
    officialUrl: "https://chatgpt.com/",
  },
  {
    id: "claude",
    name: "Claude",
    category: "Assistants IA",
    summary: "Assistant IA pour travailler avec du texte, des documents, du raisonnement et du code.",
    access: "Service tiers",
    officialUrl: "https://claude.ai/",
  },
  {
    id: "gemini",
    name: "Gemini",
    category: "Assistants IA",
    summary: "Assistant IA de Google pour la recherche, la compréhension et la création.",
    access: "Service tiers",
    officialUrl: "https://gemini.google.com/",
  },
  {
    id: "n8n",
    name: "n8n",
    category: "Automatisation",
    summary: "Plateforme d’automatisation de workflows avec connexions à des services et modèles IA.",
    access: "Service tiers",
    officialUrl: "https://n8n.io/",
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    category: "Modèles & communauté",
    summary: "Plateforme communautaire pour découvrir des modèles, jeux de données et applications IA.",
    access: "Service tiers",
    officialUrl: "https://huggingface.co/",
  },
];

export const aiCategories = [
  "Toutes",
  "Assistants IA",
  "Automatisation",
  "Modèles & communauté",
] as const;
