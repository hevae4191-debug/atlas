"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Headphones,
  Laptop,
  LayoutGrid,
  MessageCircle,
  Search,
  Shirt,
  ShoppingBag,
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
    fetchPublicProducts()
      .then((data) => active && setProducts(data))
      .catch(() => active && setError("Impossible de charger la boutique pour le moment."));
    return () => { active = false; };
  }, [reloadKey]);

  const counts = useMemo(() => {
    const next: Record<string, number> = {};
    (products ?? []).forEach((product) => {
      next[product.category] = (next[product.category] ?? 0) + 1;
    });
    return next;
  }, [products]);

  const normalizedQuery = query.trim().toLowerCase();
  const visible = (products ?? []).filter(
    (product) =>
      (filter === "all" || product.category === filter) &&
      (!normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery)),
  );

  const title =
    filter === "all" && !normalizedQuery
      ? "À découvrir"
      : filter === "all"
        ? "Résultats de la recherche"
        : (CATEGORIES.find((category) => category.id === filter)?.label ?? "Produits");

  const categories = [
    { id: "all" as const, label: "Tous", icon: LayoutGrid, count: products?.length ?? 0 },
    ...CATEGORIES.map((category) => ({
      ...category,
      icon: icons[category.id],
      count: counts[category.id] ?? 0,
    })),
  ];

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-20 h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-[35rem] h-[28rem] w-[28rem] rounded-full bg-accent-2/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-10 lg:p-14"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_35%,rgba(124,92,255,.18),transparent_50%)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
              <div>
                <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-2 sm:text-xs">
                  <span className="h-px w-8 bg-accent-2/70" />
                  Boutique ATLAS
                </p>
                <h1 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl lg:text-7xl">
                  Les bons produits.
                  <span className="block text-white/40">Le bon endroit.</span>
                </h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                  Explorez notre sélection de produits. Quand un article vous intéresse, échangez directement avec l&apos;équipe sur WhatsApp pour confirmer sa disponibilité et commander.
                </p>
              </div>
              <div className="relative flex min-h-44 items-center justify-center lg:justify-end">
                <div aria-hidden="true" className="absolute right-4 h-40 w-40 rounded-full border border-white/[0.08] sm:right-10 sm:h-52 sm:w-52" />
                <div aria-hidden="true" className="absolute right-10 h-28 w-28 rotate-45 rounded-[2rem] border border-accent/30 sm:right-20 sm:h-36 sm:w-36" />
                <div aria-hidden="true" className="absolute h-28 w-28 rounded-full bg-accent/20 blur-3xl" />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.8rem] border border-white/10 bg-black/60 shadow-[0_25px_60px_-30px_rgba(124,92,255,.8)] sm:h-28 sm:w-28">
                  <ShoppingBag className="h-10 w-10 text-white/85 sm:h-12 sm:w-12" strokeWidth={1.2} />
                </div>
                <div className="absolute bottom-0 right-0 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-[10px] uppercase tracking-[0.13em] text-white/45 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                  Commande par WhatsApp
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Catalogue</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
            </div>
            <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-5 transition focus-within:border-accent/50 sm:max-w-sm">
              <Search className="h-4 w-4 shrink-0 text-white/35" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un produit…"
                aria-label="Rechercher un produit"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
              />
              {query && <button type="button" onClick={() => setQuery("")} className="text-xs text-white/40 hover:text-white">Effacer</button>}
            </label>
          </div>

          <nav className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Catégories">
            {categories.map((category) => {
              const Icon = category.icon;
              const selected = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(category.id as Filter)}
                  aria-pressed={selected}
                  className={`inline-flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-medium transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2 ${
                    selected
                      ? "border-white bg-white text-[#09090f]"
                      : "border-white/10 bg-white/[0.02] text-white/55 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {category.label}
                  <span className={`text-[10px] ${selected ? "text-black/50" : "text-white/30"}`}>{category.count}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-5 flex items-center justify-between border-b border-white/[0.08] pb-4 text-xs text-white/35">
            <p>{products ? `${visible.length} produit(s)` : "Catalogue"}</p>
            <p className="hidden sm:block">Sélection ATLAS · Bamako</p>
          </div>

          <div className="mt-7">
            {error ? (
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-8 text-center sm:p-12">
                <p role="alert" className="text-sm text-red-200">{error}</p>
                <button type="button" onClick={() => { setError(null); setReloadKey((key) => key + 1); }} className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 transition hover:border-white/30 hover:text-white">
                  Réessayer
                </button>
              </div>
            ) : products === null ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2, 3, 4, 5].map((item) => <div key={item} className="aspect-[4/5] animate-pulse rounded-[1.5rem] border border-white/[0.07] bg-white/[0.025]" />)}
              </div>
            ) : visible.length === 0 ? (
              <div className="flex flex-col items-center rounded-[1.5rem] border border-dashed border-white/12 bg-white/[0.02] px-6 py-12 text-center">
                <Search className="h-6 w-6 text-white/30" />
                <h3 className="mt-4 text-lg font-semibold text-white">Aucun produit trouvé.</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/45">Essayez un autre terme ou sélectionnez une catégorie différente.</p>
                <button type="button" onClick={() => { setFilter("all"); setQuery(""); }} className="mt-5 rounded-full border border-white/12 px-5 py-2.5 text-sm text-white/70 transition hover:text-white">Réinitialiser les filtres</button>
              </div>
            ) : (
              <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {visible.map((product, index) => (
                    <motion.li
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.38, delay: Math.min(index, 7) * 0.035, ease: "easeOut" }}
                      whileHover={{ y: -5 }}
                      className="group flex min-w-0 flex-col overflow-hidden rounded-[1.45rem] border border-white/[0.09] bg-[#0d0d14] transition-colors duration-300 hover:border-white/20"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#11111a]">
                        {product.has_image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={publicImageUrl(product.id)}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/25">
                            <ShoppingBag className="h-8 w-8" strokeWidth={1.2} />
                            <span className="text-[10px] uppercase tracking-[0.16em]">Photo bientôt disponible</span>
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0d14]/80 to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.15em] text-white/75 backdrop-blur-md">{product.category_label}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="text-base font-semibold leading-snug text-white/90">{product.name}</h3>
                        {product.description && <p className="mt-2 line-clamp-3 text-xs leading-5 text-white/45">{product.description}</p>}
                        <div className="mt-auto pt-5">
                          <p className="text-xl font-semibold tracking-tight text-white">{formatPrice(product.price, product.currency)}</p>
                          <a
                            href={whatsappLink(product)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/order mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-3 text-xs font-semibold text-white/75 transition hover:border-white/25 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Commander sur WhatsApp
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/order:translate-x-0.5 group-hover/order:-translate-y-0.5" />
                          </a>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </div>

          <motion.div
            className="mt-16 flex flex-col justify-between gap-6 rounded-[1.5rem] border border-white/[0.08] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:p-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-2">Besoin d&apos;un conseil ?</p>
              <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Nous vous aidons à choisir.</h2>
              <p className="mt-2 text-sm text-white/45">Contactez l&apos;équipe ATLAS pour confirmer un produit ou poser vos questions.</p>
            </div>
            <Link href="/#contact" className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#08080d] transition hover:-translate-y-0.5 hover:bg-white/90">
              Contacter ATLAS <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
