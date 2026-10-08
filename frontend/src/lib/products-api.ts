import { API_URL, apiFetch } from "@/lib/http";

export type Category =
  | "ordinateurs"
  | "smartphones"
  | "accessoires"
  | "vetements"
  | "cosmetiques"
  | "electronique";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "ordinateurs", label: "Ordinateurs et bureautique" },
  { id: "smartphones", label: "Smartphones" },
  { id: "accessoires", label: "Accessoires" },
  { id: "vetements", label: "Vêtements" },
  { id: "cosmetiques", label: "Produits cosmétiques" },
  { id: "electronique", label: "Appareils électroniques" },
];

export type Currency = "XOF" | "EUR" | "USD";

export type Product = {
  id: number;
  name: string;
  description: string;
  category: Category;
  category_label: string;
  price: number;
  currency: Currency;
  has_image: boolean;
  is_available: boolean;
};

export type ProductPayload = {
  name: string;
  description: string;
  category: Category;
  price: number;
  currency: Currency;
  is_available: boolean;
};

// Numéro WhatsApp de la boutique (format international, sans "+").
export const WHATSAPP_NUMBER = "22368818082";

export function publicImageUrl(id: number): string {
  return `${API_URL}/products/${id}/image`;
}

export function adminImageUrl(id: number): string {
  return `${API_URL}/admin/products/${id}/image`;
}

async function readDetail(res: Response): Promise<string> {
  let detail = "L'opération a échoué.";
  try {
    const data = await res.json();
    if (typeof data.detail === "string") detail = data.detail;
    else if (Array.isArray(data.detail) && data.detail[0]?.msg)
      detail = String(data.detail[0].msg);
  } catch {
    // réponse sans JSON : message par défaut
  }
  return detail;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData;
  const res = await apiFetch(path, {
    ...init,
    headers: {
      ...(isForm ? {} : { "Content-Type": "application/json" }),
      ...(init.headers ?? {}),
    },
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (!res.ok) {
    throw new Error(await readDetail(res));
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// ---------- Public ----------

export const fetchPublicProducts = () => request<Product[]>("/products");

// ---------- Admin ----------

export const fetchAdminProducts = () =>
  request<Product[]>("/admin/products");

export const createProduct = (payload: ProductPayload) =>
  request<Product>("/admin/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateProduct = (id: number, payload: ProductPayload) =>
  request<Product>(`/admin/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteProduct = (id: number) =>
  request<void>(`/admin/products/${id}`, { method: "DELETE" });

export function uploadProductImage(id: number, file: File): Promise<Product> {
  const form = new FormData();
  form.append("file", file);
  return request<Product>(`/admin/products/${id}/image`, {
    method: "POST",
    body: form,
  });
}

export const deleteProductImage = (id: number) =>
  request<Product>(`/admin/products/${id}/image`, { method: "DELETE" });

export function formatPrice(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "XOF" ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
}

export function whatsappLink(product: Product): string {
  const text =
    `Bonjour ATLAS, je souhaite commander : ${product.name} ` +
    `(${formatPrice(product.price, product.currency)}).`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}