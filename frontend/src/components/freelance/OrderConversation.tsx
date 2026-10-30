"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchOrderMessages, sendOrderMessage, type OrderMessage } from "@/lib/freelance-api";

export default function OrderConversation({ orderId, userId, readOnly = false }: { orderId: number; userId: number; readOnly?: boolean }) {
  const [messages,setMessages]=useState<OrderMessage[]>([]);
  const [body,setBody]=useState("");
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const load=useCallback(async()=>{try{setMessages(await fetchOrderMessages(orderId));setError(null)}catch(e){setError(e instanceof Error?e.message:"Conversation indisponible.")}finally{setLoading(false)}},[orderId]);
  useEffect(()=>{void load()},[load]);
  async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();if(!body.trim())return;setBusy(true);setError(null);try{const m=await sendOrderMessage(orderId,body.trim());setMessages(prev=>[...prev,m]);setBody("")}catch(e){setError(e instanceof Error?e.message:"Envoi impossible.")}finally{setBusy(false)}}
  return <section className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4"><div className="flex items-center justify-between gap-3"><h4 className="font-semibold text-white">Conversation de la commande</h4><span className="text-[10px] uppercase tracking-wider text-white/35">{messages.length} message(s)</span></div><div className="mt-3 max-h-72 space-y-2 overflow-y-auto">{loading?<p className="text-sm text-white/40">Chargement de la conversation…</p>:messages.length===0?<p className="rounded-xl border border-dashed border-white/10 p-4 text-sm text-white/40">Aucun message. Échangez ici pour clarifier le brief et les livrables.</p>:messages.map(m=><div key={m.id} className={`max-w-[92%] rounded-2xl p-3 text-sm ${m.sender_id===userId?"ml-auto bg-violet-400/15 text-white":"bg-white/[.05] text-white/75"}`}><div className="mb-1 flex items-center justify-between gap-3 text-[10px] text-white/40"><span>{m.sender_id===userId?"Vous":m.sender_name}</span><time>{new Date(m.created_at).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"})}</time></div><p className="whitespace-pre-wrap break-words">{m.body}</p></div>)}</div>{error&&<p role="alert" className="mt-3 text-xs text-red-300">{error}</p>}{!readOnly&&<form onSubmit={submit} className="mt-3 flex flex-col gap-2 sm:flex-row"><textarea value={body} onChange={e=>setBody(e.target.value)} maxLength={3000} rows={2} placeholder="Écrire un message à propos de cette commande…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#090910] px-3 py-3 text-sm text-white outline-none focus:border-violet-300/50" required/><button disabled={busy||!body.trim()} className="rounded-xl bg-violet-400 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">{busy?"Envoi…":"Envoyer"}</button></form>}</section>;
}
