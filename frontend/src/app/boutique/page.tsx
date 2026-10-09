"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cpu,
  Headphones,
  Laptop,
  LayoutGrid,
  MessageCircle,
  Search,
  Shirt,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  CATEGORIES,
  fetchPublicProducts,
  formatPrice,
  publicImageUrl,
  whatsappLink,
  type Category,
  type Product,
} from "@/lib/products-api";

type Filter = Category | "all";

const icons: Record<Category, LucideIcon> = {
  ordinateurs: Laptop,
  smartphones: Smartphone,
  accessoires: Headphones,
  vetements: Shirt,
  cosmetiques: Sparkles,
  electronique: Cpu,
};

export default function BoutiquePage() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setError(null);
    fetchPublicProducts()
      .then((d) => active && setProducts(d))
      .catch(
        () =>
          active &&
          setError("Impossible de charger la boutique pour le moment."),
      );
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    (products ?? []).forEach((p) => {
      c[p.category] = (c[p.category] ?? 0) + 1;
    });
    return c;
  }, [products]);

  const q = query.trim().toLowerCase();
  const visible = (products ?? []).filter(
    (p) =>
      (filter === "all" || p.category === filter) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)),
  );

  const title =
    filter === "all" && !q
      ? "Nouveautés"
      : filter === "all"
        ? "Résultats de la recherche"
        : (CATEGORIES.find((c) => c.id === filter)?.label ?? "Produits");

  const tile = (active: boolean) =>
    `flex flex-col items-center gap-2 rounded-2xl border p-4 text-center text-sm transition-colors ${
      active
        ? "border-accent bg-accent/15 text-foreground"
        : "border-border bg-surface text-muted hover:border-accent hover:text-foreground"
    }`;

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden px-6 pb-24 pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/4 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[140px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Boutique ATLAS
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              Tout pour votre quotidien digital
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">
              Ordinateurs, smartphones, accessoires, vêtements, cosmétiques et
              appareils électroniques. Choisissez un produit et commandez
              directement sur WhatsApp.
            </p>
          </motion.div>

          <div className="mx-auto mt-10 flex max-w-md items-center gap-3 rounded-full border border-border bg-surface px-5 py-3">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit"
              aria-label="Rechercher un produit"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </div>

          <nav
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
            aria-label="Catégories"
          >
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={tile(filter === "all")}
            >
              <LayoutGrid className="h-6 w-6" />
              <span>Tous</span>
              <span className="text-xs text-muted">
                {products ? products.length : "-"}
              </span>
            </button>
            {CATEGORIES.map((c) => {
              const Icon = icons[c.id];
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFilter(c.id)}
                  className={tile(filter === c.id)}
                >
                  <Icon className="h-6 w-6" />
                  <span>{c.label}</span>
                  <span className="text-xs text-muted">
                    {products ? (counts[c.id] ?? 0) : "-"}
                  </span>
                </button>
              );
            })}
          </nav>

          <h2 className="mb-6 mt-14 text-2xl font-semibold">{title}</h2>

          {error ? (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
              <p className="text-red-400">{error}</p>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                className="mt-5 rounded-full border border-border px-6 py-2 text-sm hover:border-accent"
              >
                Réessayer
              </button>
            </div>
          ) : products === null ? (
            <p className="text-center text-muted">Chargement...</p>
          ) : visible.length === 0 ? (
            <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
              Aucun produit ne correspond pour le moment.
            </p>
          ) : (
            <motion.ul
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visible.map((p, i) => (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(i, 8) * 0.05,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -6 }}
                    className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
                  >
                    <div className="aspect-square w-full bg-background">
                      {p.has_image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={publicImageUrl(p.id)}
                          alt={p.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-sm text-muted">
                          Photo bientôt disponible
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-accent-2">
                        {p.category_label}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold leading-snug">
                        {p.name}
                      </h3>
                      {p.description && (
                        <p className="mt-2 line-clamp-3 text-sm text-muted">
                          {p.description}
                        </p>
                      )}
                      <p className="mt-4 text-xl font-bold">
                        {formatPrice(p.price, p.currency)}
                      </p>
                      <a
                        href={whatsappLink(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Commander sur WhatsApp
                      </a>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}