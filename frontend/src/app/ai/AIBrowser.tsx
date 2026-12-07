"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Bot, ExternalLink, Search, Workflow } from "lucide-react";
import PlatformShell from "@/components/platform/PlatformShell";
import { aiCategories, aiTools } from "@/data/ai-tools";

export default function AIBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof aiCategories)[number]>("Toutes");

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("fr");
    return aiTools.filter((item) => {
      const matchesCategory = category === "Toutes" || item.category === category;
      const matchesQuery =
        !needle ||
        [item.name, item.category, item.summary].join(" ").toLocaleLowerCase("fr").includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <PlatformShell>
      <section className="directory-hero ai-directory-hero">
        <div className="shell-width">
          <div className="eyebrow"><Bot size={15} /> ATLAS / AI</div>
          <div className="directory-heading">
            <div>
              <h1>Comprendre l’IA.<br /><span>Choisir ses outils.</span></h1>
              <p>Un répertoire pour découvrir les assistants, plateformes et solutions d’automatisation utiles à vos projets.</p>
            </div>
            <div className="directory-count">
              <strong>{aiTools.length.toString().padStart(2, "0")}</strong>
              <span>services tiers<br />référencés</span>
            </div>
          </div>
          <div className="directory-search">
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher un assistant, un workflow ou une plateforme…"
              aria-label="Rechercher dans ATLAS AI"
            />
            <span className="search-hint">Recherche instantanée</span>
          </div>
        </div>
      </section>

      <section className="directory-content shell-width" aria-label="Répertoire ATLAS AI">
        <div className="directory-toolbar">
          <div className="filter-label"><Workflow size={16} /> Explorer par famille</div>
          <div className="filter-chips" role="group" aria-label="Catégories d’outils IA">
            {aiCategories.map((item) => (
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
            <span className="section-kicker">RÉPERTOIRE ATLAS</span>
            <h2>Outils à découvrir</h2>
          </div>
          <span className="results-total">{filtered.length} résultat(s)</span>
        </div>

        {filtered.length ? (
          <div className="resource-grid ai-resource-grid">
            {filtered.map((item) => (
              <article className="resource-card ai-resource-card" key={item.id}>
                <div className="resource-card-top">
                  <span className="resource-category">{item.category}</span>
                  <span className="resource-external"><ExternalLink size={14} /> Hors ATLAS</span>
                </div>
                <h3>{item.name}</h3>
                <p className="resource-summary">{item.summary}</p>
                <div className="ai-card-bottom">
                  <span className="third-party-label">{item.access}</span>
                  <a href={item.officialUrl} target="_blank" rel="noreferrer" className="text-link">
                    Site officiel <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <Search size={22} />
            <h3>Aucun outil ne correspond à cette recherche.</h3>
            <p>Essaie un autre terme ou réinitialise les filtres.</p>
            <button type="button" className="text-link" onClick={() => { setQuery(""); setCategory("Toutes"); }}>
              Effacer les filtres
            </button>
          </div>
        )}

        <aside className="editorial-note">
          <Bot size={19} />
          <div>
            <strong>Référencer un service ne signifie pas l’intégrer.</strong>
            <p>Les liens de cette page ouvrent des services externes. ATLAS ne fournit pas encore d’exécution de modèles, de crédits IA ou de connexions API depuis cette interface.</p>
          </div>
        </aside>
        <p className="directory-back"><Link href="/">← Retour à l’accueil ATLAS</Link></p>
      </section>
    </PlatformShell>
  );
}
