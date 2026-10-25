const deployedUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : undefined;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? deployedUrl ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "ATLAS";

export const SITE_DESCRIPTION =
  "ATLAS, agence digitale à Bamako (Mali) : création de site web, de logo et d'affiches, visibilité sur les réseaux sociaux, boutique en ligne et freelances du Mali et d'Afrique de l'Ouest.";
