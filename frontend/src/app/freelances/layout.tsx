import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelances et designers du Mali : logo, affiche, flyer, Snapchat",
  description:
    "Trouvez un freelance du Mali ou d'Afrique de l'Ouest pour votre logo, affiche, flyer ou filtre Snapchat, dès 3 000 FCFA. Designers : proposez vos services sur ATLAS.",
  alternates: { canonical: "/freelances" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}