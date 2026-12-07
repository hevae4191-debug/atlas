"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, ExternalLink, Search, ShieldCheck, SlidersHorizontal } from "lucide-react";
import PlatformShell from "@/components/platform/PlatformShell";
import { libraryCategories, libraryResources } from "@/data/library";

export default function LibraryBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof libraryCategories)[number]>("Toutes");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");
    if (initialQuery) setQuery(initialQuery);
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("fr");
    return libraryResources.filter((item) => {
      const matchesCategory = category === "Toutes" || item.category === category;
      const matchesQuery =
        !needle ||
        [item.name, item.category, item.summary, item.license]
          .join(" ")
          .toLocaleLowerCase("fr")
          .includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <PlatformShell>
      <section className="directory-hero">
        <div className="shell-width">
          <div className="eyebrow"><BookOpen size={15} /> ATLAS / LIBRARY</div>
          <div className="directory-heading">
            <div>
              <h1>Les bons outils.<br /><span>Les bonnes ressources.</span></h1>
              <p>Une bibliothèque organisée de logiciels, projets et ressources numériques, avec leurs sources et leurs licences.</p>
            </div>
            <div className="directory-count">
              <strong>{libraryResources.length.toString().padStart(2, "0")}</strong>
              <span>fiches pilotes<br />documentées</span>
            </div>
          </div>
          <div className="directory-search">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher un outil, un usage ou une licence…"
              aria-label="Rechercher dans Library"
            />
            <span className="search-hint">Recherche instantanée</span>
          </div>
        </div>
      </section>

      <section className="directory-content shell-width" aria-label="Catalogue Library">
        <div className="directory-toolbar">
          <div className="filter-label"><SlidersHorizontal size={16} /> Filtrer par univers</div>
          <div className="filter-chips" role="group" aria-label="Catégories de ressources">
            {libraryCategories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? "filter-chip active" : "filter-chip"}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="results-heading">
          <div>
            <span className="section-kicker">SÉLECTION ATLAS</span>
            <h2>Ressources à explorer</h2>
          </div>
          <span className="results-total">{filtered.length} résultat(s)</span>
        </div>

        {filtered.length ? (
          <div className="resource-grid">
            {filtered.map((item) => (
              <article className="resource-card" key={item.id}>
                <div className="resource-card-top">
                  <span className="resource-category">{item.category}</span>
                  <span className="resource-external"><ExternalLink size={14} /> Source externe</span>
                </div>
                <h3>{item.name}</h3>
                <p className="resource-summary">{item.summary}</p>
                <div className="resource-meta">
                  <span>Licence</span>
                  <strong>{item.license}</strong>
                  <span>Format</span>
                  <strong>{item.format}</strong>
                </div>
                <div className="resource-card-bottom">
                  <span className="verified-label"><ShieldCheck size={14} /> Vérifié le {item.verifiedOn}</span>
                  <a href={item.officialUrl} target="_blank" rel="noreferrer" className="text-link">
                    {item.sourceLabel} <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <Search size={22} />
            <h3>Aucune ressource ne correspond à cette recherche.</h3>
            <p>Essaie un autre terme ou réinitialise les filtres.</p>
            <button type="button" className="text-link" onClick={() => { setQuery(""); setCategory("Toutes"); }}>
              Effacer les filtres
            </button>
          </div>
        )}

        <aside className="editorial-note">
          <ShieldCheck size={19} />
          <div>
            <strong>Une bibliothèque référencée, pas un dépôt de copies.</strong>
            <p>ATLAS renvoie vers les sources originales et documente les licences. Les logiciels ne sont ni hébergés ni redistribués par ATLAS. Chaque fiche doit être contrôlée avant sa publication définitive.</p>
          </div>
        </aside>
        <p className="directory-back"><Link href="/">← Retour à l’accueil ATLAS</Link></p>
      </section>
    </PlatformShell>
  );
}
