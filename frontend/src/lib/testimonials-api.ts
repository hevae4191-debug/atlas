import { apiFetch } from "@/lib/http";

export type PublicTestimonial = {
  id: number;
  author_name: string;
  author_role: string;
  message: string;
  rating: number;
};

export type AdminTestimonial = PublicTestimonial & {
  is_approved: boolean;
  created_at: string;
};

export type TestimonialPayload = {
  author_name: string;
  author_role: string;
  message: string;
  rating: number;
  consent: boolean;
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await apiFetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
  });
  if (res.status === 401) throw new Error("Session expirée. Reconnectez-vous.");
  if (res.status === 429)
    throw new Error("Trop d'envois. Réessayez dans une heure.");
  if (!res.ok) {
    let detail = "L'opération a échoué.";
    try {
      const data = await res.json();
      if (typeof data.detail === "string") detail = data.detail;
      else if (Array.isArray(data.detail) && data.detail[0]?.msg)
        detail = String(data.detail[0].msg);
    } catch {
      // réponse sans JSON : message par défaut
    }
    throw new Error(detail);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const fetchPublicTestimonials = () =>
  request<PublicTestimonial[]>("/testimonials");

export const submitTestimonial = (payload: TestimonialPayload) =>
  request<{ status: string }>("/testimonials", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const fetchAdminTestimonials = () =>
  request<AdminTestimonial[]>("/admin/testimonials");

export const createAdminTestimonial = (payload: TestimonialPayload) =>
  request<AdminTestimonial>("/admin/testimonials", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const setTestimonialApproval = (id: number, is_approved: boolean) =>
  request<AdminTestimonial>(`/admin/testimonials/${id}/approval`, {
    method: "PUT",
    body: JSON.stringify({ is_approved }),
  });

export const deleteTestimonial = (id: number) =>
  request<void>(`/admin/testimonials/${id}`, { method: "DELETE" });