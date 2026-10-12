import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boutique en ligne : ordinateurs, smartphones, accessoires à Bamako",
  description:
    "Boutique ATLAS à Bamako : ordinateurs portables, smartphones, accessoires, vêtements, produits cosmétiques et appareils électroniques. Commande directe sur WhatsApp.",
  alternates: { canonical: "/boutique" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}