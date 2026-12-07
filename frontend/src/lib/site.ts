const deployedUrl = process.env.VERCEL_URL
  ? "https://" + process.env.VERCEL_URL
  : undefined;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? deployedUrl ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "ATLAS";

export const SITE_DESCRIPTION =
  "ATLAS est une plateforme numérique pour explorer des ressources sélectionnées, découvrir des outils d’intelligence artificielle et accéder progressivement à de nouveaux univers de création et d’apprentissage.";
