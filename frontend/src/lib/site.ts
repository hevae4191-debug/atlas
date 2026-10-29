const deployedUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : undefined;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? deployedUrl ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "ATLAS";

export const SITE_DESCRIPTION =
  "ATLAS, marketplace technologique à Bamako (Mali), connecte les entreprises aux talents digitaux et propose un Espace Client pour suivre les projets, livrables, commandes et services gérés.";
