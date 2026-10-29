import { apiFetch } from "@/lib/http";
import { triggerBlobDownload } from "@/lib/download";

export type Category = "logo" | "affiche" | "flyer" | "snapchat" | "autre";
export type Tier = "essentiel" | "standard" | "premium";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "logo", label: "Logo" },
  { id: "affiche", label: "Affiche" },
  { id: "flyer", label: "Flyer" },
  { id: "snapchat", label: "Filtre Snapchat" },
  { id: "autre", label: "Autre création" },
];

export const TIERS: { id: Tier; label: string; min: number }[] = [
  { id: "essentiel", label: "Essentiel", min: 3000 },
  { id: "standard", label: "Standard", min: 5000 },
  { id: "premium", label: "Premium", min: 10000 },
];

export const COMMISSION_PERCENT = 5;

export const ORDER_STATUS: Record<string, string> = {
  demandee: "Demandée",
  acceptee: "Acceptée",
  livree: "Livrée",
  terminee: "Terminée",
  refusee: "Refusée",
  annulee: "Annulée",
};

export const PAYMENT_STATUS: Record<string, string> = {
  a_payer: "Paiement en attente",
  recu: "Paiement reçu par ATLAS",
  verse: "Versé au freelance",
  rembourse: "Remboursé",
};

export type ProfileStatus = "pending" | "approved" | "rejected";

export type Profile = {
  id: number;
  display_name: string;
  bio: string;
  skills: string;
  city: string;
  phone: string;
  status: ProfileStatus;
};
export type ProfilePayload = Omit<Profile, "id" | "status">;
export type AdminProfile = Profile & { user_name: string; user_email: string };

export type PortfolioItem = { id: number; profile_id: number; title: string; description: string; category: string; project_url: string | null; is_featured: boolean };
export type PortfolioPayload = Omit<PortfolioItem, "id" | "profile_id">;

export type Gig = {
  id: number;
  profile_id: number;
  title: string;
  description: string;
  category: Category;
  tier: Tier;
  price: number;
  delivery_days: number;
  is_active: boolean;
  freelancer_name: string;
  freelancer_city: string;
  freelancer_bio: string;
  rating_avg: number | null;
  reviews_count: number;
  completed: number;
};
export type GigPayload = {
  title: string;
  description: string;
  category: Category;
  tier: Tier;
  price: number;
  delivery_days: number;
  is_active: boolean;
};

export type Order = {
  id: number;
  gig_title: string;
  price: number;
  commission: number;
  payout: number;
  brief: string;
  status: string;
  payment_status: string;
  delivery_note: string;
  has_file: boolean;
  delivery_name: string | null;
  rating: number | null;
  review: string | null;
  created_at: string;
  delivered_at: string | null;
  client_name: string;
  freelancer_name: string;
};
export type AdminOrder = Order & {
  client_email: string;
  freelancer_phone: string;
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData;
  const res = await apiFetch(path, {
    ...init,
    headers: {
      ...(isForm ? {} : { "Content-Type": "application/json" }),
      ...(init.headers ?? {}),
    },
  });
  if (res.status === 401) throw new Error("Session expirée. Reconnectez-vous.");
  if (res.status === 429)
    throw new Error("Trop de tentatives. Réessayez plus tard.");
  if (!res.ok) {
    let detail = "L'opération a échoué.";
    try {
      const data = await res.json();
      if (typeof data.detail === "string") detail = data.detail;
      else if (Array.isArray(data.detail) && data.detail[0]?.msg)
        detail = String(data.detail[0].msg).replace(/^Value error, /, "");
    } catch {
      // réponse sans JSON : message par défaut
    }
    throw new Error(detail);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  body: JSON.stringify(body),
});

// Public
export const fetchGigs = (category?: Category) =>
  request<Gig[]>(`/freelance/gigs${category ? `?category=${category}` : ""}`);

// Profil et prestations
export const fetchMyProfile = () => request<Profile | null>("/freelance/me");
export const saveMyProfile = (p: ProfilePayload) =>
  request<Profile>("/freelance/me", json("PUT", p));
export const fetchMyGigs = () => request<Gig[]>("/freelance/me/gigs");
export const createGig = (g: GigPayload) =>
  request<Gig>("/freelance/me/gigs", json("POST", g));
export const updateGig = (id: number, g: GigPayload) =>
  request<Gig>(`/freelance/me/gigs/${id}`, json("PUT", g));
export const deleteGig = (id: number) =>
  request<void>(`/freelance/me/gigs/${id}`, { method: "DELETE" });

// Portfolio professionnel
export const fetchMyPortfolio = () => request<PortfolioItem[]>("/freelance/me/portfolio");
export const fetchPublicPortfolio = (profileId: number) => request<PortfolioItem[]>(`/freelance/profiles/${profileId}/portfolio`);
export const createPortfolioItem = (p: PortfolioPayload) => request<PortfolioItem>("/freelance/me/portfolio", json("POST", p));
export const updatePortfolioItem = (id: number, p: PortfolioPayload) => request<PortfolioItem>(`/freelance/me/portfolio/${id}`, json("PUT", p));
export const deletePortfolioItem = (id: number) => request<void>(`/freelance/me/portfolio/${id}`, { method: "DELETE" });

export type OrderMessage = { id: number; order_id: number; sender_id: number; sender_name: string; body: string; created_at: string };
export const fetchOrderMessages = (id: number) => request<OrderMessage[]>(`/freelance/orders/${id}/messages`);
export const sendOrderMessage = (id: number, body: string) => request<OrderMessage>(`/freelance/orders/${id}/messages`, json("POST", { body }));

// Commandes
export const createOrder = (gig_id: number, brief: string) =>
  request<Order>("/freelance/orders", json("POST", { gig_id, brief }));
export const fetchMyOrders = () => request<Order[]>("/freelance/orders/mine");
export const fetchReceivedOrders = () =>
  request<Order[]>("/freelance/orders/received");
export const respondOrder = (id: number, accept: boolean) =>
  request<Order>(`/freelance/orders/${id}/respond`, json("PUT", { accept }));
export function deliverOrder(id: number, file: File, note: string) {
  const form = new FormData();
  form.append("file", file);
  form.append("note", note);
  return request<Order>(`/freelance/orders/${id}/deliver`, {
    method: "POST",
    body: form,
  });
}
export const validateOrder = (id: number) =>
  request<Order>(`/freelance/orders/${id}/validate`, { method: "PUT" });
export const reviewOrder = (id: number, rating: number, review: string) =>
  request<Order>(
    `/freelance/orders/${id}/review`,
    json("POST", { rating, review }),
  );

export async function downloadOrderFile(id: number, name: string) {
  const res = await apiFetch(`/freelance/orders/${id}/file`);
  if (res.status === 401) throw new Error("Session expirée. Reconnectez-vous.");
  if (!res.ok) throw new Error("Téléchargement impossible.");
  triggerBlobDownload(await res.blob(), name);
}

// Administration
export const fetchAdminProfiles = () =>
  request<AdminProfile[]>("/freelance/admin/profiles");
export const setProfileStatus = (id: number, status: ProfileStatus) =>
  request<Profile>(
    `/freelance/admin/profiles/${id}/status`,
    json("PUT", { status }),
  );
export const fetchAdminOrders = () =>
  request<AdminOrder[]>("/freelance/admin/orders");
export const setOrderPayment = (
  id: number,
  payment_status: "recu" | "verse" | "rembourse",
) =>
  request<{ status: string }>(
    `/freelance/admin/orders/${id}/payment`,
    json("PUT", { payment_status }),
  );
export const cancelOrder = (id: number) =>
  request<{ status: string }>(`/freelance/admin/orders/${id}/cancel`, {
    method: "PUT",
  });

export function formatXOF(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
}