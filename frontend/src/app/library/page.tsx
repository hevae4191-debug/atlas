import type { Metadata } from "next";
import LibraryBrowser from "./LibraryBrowser";

export const metadata: Metadata = {
  title: "Library — Ressources numériques sélectionnées",
  description: "Explorez des logiciels et ressources numériques référencés par ATLAS, avec liens vers leurs sources et informations de licence.",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return <LibraryBrowser />;
}
