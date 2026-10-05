import { getToken } from "@/lib/auth";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export type Currency = "XOF" | "EUR" | "USD";

export type AdminInvoice = {
  id: number;
  number: string;
  user_id: number;
  project_slug: string | null;
  project_title: string | null;
  deliverable_id: number | null;
  description: string;
  amount: number;
  currency: Currency;
  status: "a_payer" | "payee";
  issued_on: string;
  due_on: string | null;
  paid_on: string | null;
};

export type InvoicePayload = {
  number: string;
  user_id: number;
  project_slug: string | null;
  deliverable_id: number | null;
  description: string;
  amount: number;
  currency: Currency;
  status: "a_payer" | "payee";
  issued_on: string;
  due_on: string | null;
  paid_on: string | null;
};

export type ClientInvoice = {
  id: number;
  number: string;
  description: string;
  projectTitle: string | null;
  amount: number;
  currency: string;
  status: "a_payer" | "payee" | "en_retard";
  issuedOn: string;
  dueOn: string | null;
  paidOn: string | null;
  fileId: number | null;
};

export type InvoiceTotal = {
  currency: string;
  toPay: number;
  overdue: number;
  paid: number;
};

export type MyInvoices = {
  invoices: ClientInvoice[];
  totals: InvoiceTotal[];
};

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  if (!token) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init.headers ?? {}),
    },
  });

  if (res.status === 401) {
    throw new Error("Session expirée. Reconnectez-vous.");
  }
  if (res.status === 403) {
    throw new Error("Accès réservé aux administrateurs.");
  }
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

export const fetchMyInvoices = () => request<MyInvoices>("/invoices");

export const fetchAdminInvoices = () =>
  request<AdminInvoice[]>("/admin/invoices");

export const createInvoice = (payload: InvoicePayload) =>
  request<AdminInvoice>("/admin/invoices", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateInvoice = (id: number, payload: InvoicePayload) =>
  request<AdminInvoice>(`/admin/invoices/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteInvoice = (id: number) =>
  request<void>(`/admin/invoices/${id}`, { method: "DELETE" });

export function formatMoney(amount: number, currency: string): string {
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