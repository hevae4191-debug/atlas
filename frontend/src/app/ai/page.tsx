import type { Metadata } from "next";
import AIBrowser from "./AIBrowser";

export const metadata: Metadata = {
  title: "ATLAS AI — Répertoire d’outils d’intelligence artificielle",
  description: "Découvrez des assistants IA, plateformes d’automatisation et ressources de modèles référencés par ATLAS.",
  alternates: { canonical: "/ai" },
};

export default function AIPage() {
  return <AIBrowser />;
}
