import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { packs } from "@/data/packs";
import { creatives } from "@/data/creative";
import { LEGAL_DOCS } from "@/data/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    priority,
  });
  return [
    entry("", 1),
    entry("/library", 0.95),
    entry("/ai", 0.95),
    entry("/boutique", 0.9),
    entry("/freelances", 0.9),
    ...packs.map((p) => entry(`/services/${p.slug}`, 0.8)),
    ...creatives.map((c) => entry(`/creations/${c.slug}`, 0.8)),
    ...LEGAL_DOCS.map((d) => entry(`/legal/${d.slug}`, 0.3)),
  ];
}