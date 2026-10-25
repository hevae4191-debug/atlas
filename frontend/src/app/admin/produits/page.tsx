"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { logout, fetchMe, type User } from "@/lib/auth";
import {
  CATEGORIES,
  adminImageUrl,
  createProduct,
  deleteProduct,
  deleteProductImage,
  fetchAdminProducts,
  formatPrice,
  updateProduct,
  uploadProductImage,
  type Category,
  type Currency,
  type Product,
} from "@/lib/products-api";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-[#090910] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent/60 focus:ring-2 focus:ring-accent/15 disabled:opacity-50";
const labelClass = "mb-2 block text-xs font-medium text-white/50";
const navLink =
  "rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-white/65 transition hover:border-white/25 hover:text-white";

function ProductForm({
  initial,
  version,
  saving,
  error,
  onSave,
  onRemoveImage,
  onCancel,
}: {
  initial: Product | null;
  version: number;
  saving: boolean;
  error: string | null;
  onSave: (
    data: {
      name: string;
      description: string;
      category: Category;
      price: number;
      currency: Currency;
      is_available: boolean;
    },
    file: File | null,
  ) => void;
  onRemoveImage: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<Category>(
    initial?.category ?? "accessoires",
  );
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [currency, setCurrency] = useState<Currency>(initial?.currency ?? "XOF");
  const [available, setAvailable] = useState(initial?.is_available ?? true);
  const [file, setFile] = useState<File | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSave(
      {
        name: name.trim(),
        description: description.trim(),
        category,
        price: Math.round(Number(price)),
        currency,
        is_available: available,
      },
      file,
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2">
        <label className={labelClass}>Nom du produit</label>
        <input
          required
          maxLength={150}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="md:col-span-2">
        <label className={labelClass}>Description</label>
        <textarea
          rows={4}
          maxLength={3000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass}>Catégorie</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className={fieldClass}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Prix (entier)</label>
          <input
            required
            type="number"
            min={1}
            step={1}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass}>Devise</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className={fieldClass}
          >
            <option value="XOF">FCFA</option>
            <option value="EUR">Euro</option>
            <option value="USD">Dollar</option>
          </select>
        </div>
      </div>

      <div className="md:col-span-2">
        <label className={labelClass}>
          Photo (JPEG, PNG ou WebP, 2 Mo maximum)
        </label>
        {initial?.has_image && (
          <div className="mb-3 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${adminImageUrl(initial.id)}?v=${version}`}
              alt={initial.name}
              className="h-24 w-24 rounded-xl border border-white/10 object-cover"
            />
            <button
              type="button"
              onClick={onRemoveImage}
              className="rounded-full border border-white/10 px-4 py-2 text-xs hover:border-red-400 hover:text-red-300"
            >
              Retirer la photo
            </button>
          </div>
        )}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-white/45"
        />
        {file && file.size > 2 * 1024 * 1024 && (
          <p className="mt-2 text-sm text-red-300">
            Cette image dépasse 2 Mo : elle sera refusée.
          </p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm md:col-span-2">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
        />
        Disponible (visible dans la boutique)
      </label>

      {error && <p className="text-sm text-red-300 md:col-span-2">{error}</p>}

      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white disabled:opacity-60"
        >
          {saving
            ? "Enregistrement..."
            : initial
              ? "Enregistrer les modifications"
              : "Créer le produit"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-white/10 px-7 py-3 text-sm font-medium hover:border-white/25"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}

type Mode = { kind: "list" } | { kind: "form"; product: Product | null };

export default function AdminProductsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [mode, setMode] = useState<Mode>({ kind: "list" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(() => Date.now());

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace("/connexion");
  }, [router]);

  const load = useCallback(async () => {
    try {
      setProducts(await fetchAdminProducts());
      setError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Chargement impossible.";
      if (msg.includes("Session expirée")) {
        handleLogout();
        return;
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  useEffect(() => {
    let active = true;
    fetchMe().then((me) => {
      if (!active) return;
      if (!me) {
        router.replace("/connexion");
      } else if (me.role !== "admin") {
        router.replace("/espace-client");
      } else {
        setUser(me);
        load();
      }
    });
    return () => {
      active = false;
    };
  }, [router, load]);

  async function handleSave(
    data: Parameters<typeof createProduct>[0],
    file: File | null,
  ) {
    if (mode.kind !== "form") return;
    setSaving(true);
    setError(null);
    try {
      const saved = mode.product
        ? await updateProduct(mode.product.id, data)
        : await createProduct(data);
      if (file) {
        try {
          await uploadProductImage(saved.id, file);
        } catch (err) {
          // Le produit est enregistré : on signale seulement la photo.
          await load();
          setVersion(Date.now());
          setMode({ kind: "form", product: saved });
          setError(
            `Produit enregistré, mais la photo a échoué : ${
              err instanceof Error ? err.message : "erreur inconnue"
            }`,
          );
          return;
        }
      }
      await load();
      setVersion(Date.now());
      setMode({ kind: "list" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enregistrement impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function handleRemoveImage() {
    if (mode.kind !== "form" || !mode.product) return;
    try {
      const updated = await deleteProductImage(mode.product.id);
      await load();
      setVersion(Date.now());
      setMode({ kind: "form", product: updated });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Suppression impossible.");
    }
  }

  async function handleDelete(p: Product) {
    if (!window.confirm(`Supprimer définitivement « ${p.name} » ?`)) return;
    try {
      await deleteProduct(p.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Suppression impossible.");
    }
  }

  if (!user || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-white/45">
        Chargement...
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07070b] px-5 pb-24 pt-24 sm:px-8 sm:pb-24 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-[#0d0d14] p-6 sm:p-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent-2">
              Administration
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Gestion des produits
            </h1>
            <p className="mt-1 text-sm text-white/45">Connecté : {user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className={navLink}>
              Projets
            </Link>
            <Link href="/admin/factures" className={navLink}>
              Factures
            </Link>
            <Link href="/admin/temoignages" className={navLink}>Témoignages</Link><Link href="/admin/messages" className={navLink}>
              Messages
            </Link>
            <button type="button" onClick={handleLogout} className={navLink}>
              Se déconnecter
            </button>
          </div>
        </header>

        <div className="mt-10">
          {mode.kind === "form" ? (
            <div className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-6 md:p-8">
              <h2 className="mb-8 text-xl font-semibold">
                {mode.product ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <ProductForm
                key={mode.product?.id ?? "new"}
                initial={mode.product}
                version={version}
                saving={saving}
                error={error}
                onSave={handleSave}
                onRemoveImage={handleRemoveImage}
                onCancel={() => {
                  setError(null);
                  setMode({ kind: "list" });
                }}
              />
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-white/45">
                  Tous les produits ({products.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setMode({ kind: "form", product: null });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-medium text-white"
                >
                  <Plus className="h-4 w-4" /> Nouveau produit
                </button>
              </div>

              {error && <p className="mb-4 text-sm text-red-300">{error}</p>}

              {products.length === 0 ? (
                <p className="rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-8 text-center text-white/45">
                  Aucun produit pour l&apos;instant.
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {products.map((p) => (
                    <li
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#0d0d14] p-5"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        {p.has_image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={`${adminImageUrl(p.id)}?v=${version}`}
                            alt={p.name}
                            className="h-16 w-16 shrink-0 rounded-xl border border-white/10 object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/10 text-xs text-white/45">
                            Sans photo
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="font-medium">{p.name}</p>
                          <p className="mt-1 text-sm text-white/45">
                            {p.category_label} ·{" "}
                            {formatPrice(p.price, p.currency)}
                          </p>
                          <span
                            className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                              p.is_available
                                ? "bg-emerald-400/10 text-emerald-300"
                                : "bg-amber-400/10 text-amber-300"
                            }`}
                          >
                            {p.is_available ? "Visible" : "Masqué"}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setError(null);
                            setMode({ kind: "form", product: p });
                          }}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium hover:border-white/25"
                        >
                          <Pencil className="h-4 w-4" /> Modifier
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium hover:border-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" /> Supprimer
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}