"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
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

export default function BoutiquePage() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    setError(null);
    fetchPublicProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {
        if (active) setError("Impossible de charger la boutique pour le moment.");
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const visible =
    products === null
      ? []
      : filter === "all"
        ? products
        : products.filter((p) => p.category === filter);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "Tous" },
    ...CATEGORIES,
  ];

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
              Boutique
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Nos produits
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Choisissez un produit et commandez directement sur WhatsApp.
            </p>
          </motion.div>

          <nav
            className="mt-10 flex flex-wrap justify-center gap-2"
            aria-label="Catégories"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-accent text-white"
                      : "border border-border text-muted hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-12">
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
                Aucun produit dans cette catégorie pour le moment.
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
                        <h2 className="mt-2 text-lg font-semibold leading-snug">
                          {p.name}
                        </h2>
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
        </div>
      </main>
    </>
  );
}