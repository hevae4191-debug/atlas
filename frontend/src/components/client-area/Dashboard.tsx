"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, CalendarClock, CheckCircle2, CircleHelp, FileText, FolderKanban, LayoutDashboard, LogOut, Settings2, Sparkles, UserRound } from "lucide-react";
import type { Project } from "@/data/projects";
import type { User } from "@/lib/auth";
import { updateMe } from "@/lib/auth";
import { fetchProjects } from "@/lib/projects-api";
import { ProgressBar, StatusBadge } from "./Primitives";
import Timeline from "./Timeline";
import Deliverables from "./Deliverables";
import SupportModal from "./SupportModal";
import Invoices from "./Invoices";

type View = "overview" | "projects" | "invoices" | "files" | "profile";
const panel = "rounded-[1.6rem] border border-white/[0.09] bg-[#0d0d14]/90 shadow-[0_24px_80px_-50px_rgba(0,0,0,.95)]";
const metricPanel = "group relative overflow-hidden rounded-[1.4rem] border border-white/[.09] bg-gradient-to-br from-white/[.055] via-[#0d0d14] to-[#0d0d14] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/[.16] sm:p-6";
const muted = "text-sm text-white/45";
const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-white/75 transition hover:border-white/25 hover:text-white";

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return <motion.article layout className={panel}>
    <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)} className="w-full p-5 text-left sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0"><p className="text-xs uppercase tracking-[.18em] text-accent-2">{project.service}</p><h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3><p className={muted}>{project.client}</p></div>
        <span className="shrink-0 text-sm text-white/45">{open ? "Réduire −" : "Détails +"}</span>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><StatusBadge status={project.status} label={project.statusLabel}/><span className="text-sm text-white/65">{project.progress}% terminé</span></div>
      <div className="mt-3"><ProgressBar value={project.progress} done={project.status === "termine"}/></div>
    </button>
    <AnimatePresence initial={false}>{open && <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><div className="border-t border-white/[.08] p-5 sm:p-6"><h4 className="mb-4 font-semibold">Étapes du projet</h4><Timeline steps={project.steps}/><h4 className="mb-3 mt-8 font-semibold">Fichiers et livrables</h4><Deliverables items={project.deliverables}/></div></motion.div>}</AnimatePresence>
  </motion.article>;
}

export default function Dashboard({ user: initialUser, onLogout }: { user: User; onLogout: () => void }) {
  const [user,setUser]=useState(initialUser);
  const [projects,setProjects]=useState<Project[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState<string|null>(null);
  const [retry,setRetry]=useState(0);
  const [view,setView]=useState<View>("overview");
  const [supportOpen,setSupportOpen]=useState(false);
  const [name,setName]=useState(initialUser.full_name);
  const [saving,setSaving]=useState(false);
  const [profileMessage,setProfileMessage]=useState<string|null>(null);
  const active=useMemo(()=>projects.filter(p=>p.status!=="termine"),[projects]);
  const done=useMemo(()=>projects.filter(p=>p.status==="termine"),[projects]);
  const files=useMemo(()=>projects.flatMap(p=>p.deliverables).filter(d=>!d.isInvoice),[projects]);

  useEffect(()=>{let alive=true;setLoading(true);setError(null);const timeout=window.setTimeout(()=>{if(alive){setError("Le chargement prend trop de temps.");setLoading(false)}},15000);fetchProjects().then(data=>{if(!alive)return;setProjects(data)}).catch(e=>{if(alive)setError(e instanceof Error?e.message:"Impossible de charger les projets.")}).finally(()=>{if(alive){clearTimeout(timeout);setLoading(false)}});return()=>{alive=false;clearTimeout(timeout)}},[retry]);

  async function saveProfile(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setSaving(true);setProfileMessage(null);try{const updated=await updateMe(name.trim());setUser(updated);setName(updated.full_name);setProfileMessage("Vos informations ont été enregistrées.")}catch(e){setProfileMessage(e instanceof Error?e.message:"Enregistrement impossible.")}finally{setSaving(false)}}
  const nav:{id:View;label:string;icon:typeof LayoutDashboard}[]=[
    {id:"overview",label:"Vue d’ensemble",icon:LayoutDashboard},{id:"projects",label:"Mes projets",icon:FolderKanban},{id:"invoices",label:"Factures",icon:FileText},{id:"files",label:"Mes fichiers",icon:BriefcaseBusiness},{id:"profile",label:"Mon profil",icon:UserRound}
  ];
  return <main className="atlas-dashboard-backdrop relative min-h-screen overflow-hidden px-4 pb-28 pt-20 sm:px-8 sm:pt-24 lg:px-10">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden"><div className="atlas-ambient-blob absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[130px]"/><div className="atlas-ambient-blob-delay absolute -left-24 top-[35%] h-[24rem] w-[24rem] rounded-full bg-accent-2/10 blur-[120px]"/><div className="atlas-ambient-grid absolute inset-0 opacity-20"/></div>
    <div className="relative z-10 mx-auto max-w-7xl">
      <header className={panel+" relative isolate overflow-hidden bg-gradient-to-br from-[#1b1731] via-[#0d0d14] to-[#0d1822] p-6 sm:p-8 lg:p-10"}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-accent/20 blur-[90px]"/>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-[28%] -z-10 h-64 w-64 rounded-full bg-accent-2/[.08] blur-[90px]"/>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-accent-2/20 bg-accent-2/[.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.22em] text-accent-2"><Sparkles className="h-3.5 w-3.5"/> ATLAS · Espace client</p>
            <h1 className="mt-5 text-3xl font-semibold leading-[1.06] tracking-[-.045em] text-white sm:text-4xl lg:text-5xl">Bonjour {user.full_name.split(" ")[0] || "et bienvenue"}<span className="text-accent-2">.</span></h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/55 sm:text-base">Votre espace pour garder la maîtrise de vos projets, retrouver vos fichiers et avancer avec l’équipe ATLAS.</p>
            <div className="mt-6 flex flex-wrap gap-2"><a className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#09090f] transition hover:-translate-y-0.5 hover:bg-white/90" href="/freelances">Explorer les talents <ArrowUpRight className="h-4 w-4"/></a><button className={btn+" bg-white/[.035]"} onClick={()=>setSupportOpen(true)}><CircleHelp className="h-4 w-4"/> Assistance</button></div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/[.1] bg-black/20 p-4 backdrop-blur-sm lg:min-w-64">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-[#9b7aff] text-base font-bold text-white shadow-lg shadow-accent/20">{user.full_name.split(" ").filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-white">{user.full_name}</p><p className="mt-1 truncate text-xs text-white/40">{user.email}</p><p className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/> Espace personnel sécurisé</p></div>
            <button aria-label="Se déconnecter" title="Se déconnecter" className="rounded-xl border border-white/10 p-2 text-white/55 transition hover:border-red-300/30 hover:text-red-200" onClick={onLogout}><LogOut className="h-4 w-4"/></button>
          </div>
        </div>
      </header>
      <nav aria-label="Navigation de l’espace client" className="mt-5 flex gap-2 overflow-x-auto rounded-2xl border border-white/[.08] bg-[#0a0a11]/85 p-2 backdrop-blur-xl">{nav.map(item=><button key={item.id} aria-current={view===item.id?"page":undefined} onClick={()=>setView(item.id)} className={"relative flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium transition duration-200 "+(view===item.id?"bg-gradient-to-r from-accent to-[#9574ff] text-white shadow-lg shadow-accent/20":"text-white/50 hover:bg-white/[.055] hover:text-white")}><item.icon className="h-4 w-4"/>{item.label}</button>)}</nav>
      {view==="overview"&&<section className="mt-6 space-y-6">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[{label:"Projets en cours",value:active.length,icon:FolderKanban,sub:"À suivre ici",tone:"text-violet-200 bg-violet-300/10 border-violet-200/15"},{label:"Projets terminés",value:done.length,icon:CheckCircle2,sub:"Votre historique",tone:"text-emerald-200 bg-emerald-300/10 border-emerald-200/15"},{label:"Fichiers disponibles",value:files.length,icon:BriefcaseBusiness,sub:"Livrables de vos projets",tone:"text-cyan-200 bg-cyan-300/10 border-cyan-200/15"},{label:"Prochaine étape",value:active.length?"À consulter":"À définir",icon:CalendarClock,sub:active.length?"Ouvrez un projet pour voir le suivi":"Choisissez votre prochaine prestation",tone:"text-amber-100 bg-amber-200/10 border-amber-100/15"}].map(k=>{const I=k.icon;return <article key={k.label} className={metricPanel}><div aria-hidden="true" className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/[.025] blur-xl transition group-hover:bg-white/[.05]"/><div className="relative flex items-start justify-between gap-3"><span className="text-sm text-white/50">{k.label}</span><span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border "+k.tone}><I className="h-5 w-5"/></span></div><p className="relative mt-5 text-3xl font-semibold tracking-tight text-white">{loading?"—":k.value}</p><p className="relative mt-1 text-xs text-white/35">{k.sub}</p></article>})}</div>
        <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]"><section className={panel+" p-5 sm:p-6"}><div className="flex items-center justify-between gap-3"><div><h2 className="text-xl font-semibold text-white">Votre activité</h2><p className={"mt-1 "+muted}>Accédez rapidement aux informations importantes.</p></div><button className={btn} onClick={()=>setView("projects")}>Tous les projets <ArrowUpRight className="h-4 w-4"/></button></div>
        {loading?<p className={"mt-6 "+muted}>Chargement de vos projets…</p>:error?<div className="mt-6 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200">{error}<button className="ml-3 underline" onClick={()=>setRetry(v=>v+1)}>Réessayer</button></div>:active.length? <div className="mt-5 space-y-3">{active.slice(0,3).map(p=><button key={p.id} onClick={()=>setView("projects")} className="w-full rounded-xl border border-white/[.08] p-4 text-left transition hover:border-accent/50"><div className="flex items-center justify-between gap-3"><span className="font-medium text-white">{p.title}</span><span className="text-sm text-accent-2">{p.progress}%</span></div><p className="mt-1 text-xs text-white/40">{p.service} · {p.statusLabel}</p><div className="mt-3"><ProgressBar value={p.progress}/></div></button>)}</div>:<div className="mt-6 rounded-2xl border border-dashed border-white/15 p-6"><p className="font-medium text-white">Tout commence par une idée.</p><p className={"mt-2 "+muted}>Aucun projet actif pour le moment. Découvrez les services et trouvez la bonne solution pour votre besoin.</p><a href="/#services" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-2">Découvrir les services <ArrowUpRight className="h-4 w-4"/></a></div>}</section>
        <aside className={panel+" p-5 sm:p-6"}><h2 className="text-xl font-semibold text-white">Accès rapides</h2><p className={"mt-1 "+muted}>Les actions les plus utiles, sans chercher dans les menus.</p><div className="mt-5 grid gap-2">{[{title:"Consulter mes factures",sub:"Retrouver les montants et documents",view:"invoices" as View,icon:FileText},{title:"Retrouver mes livrables",sub:"Télécharger les fichiers de projet",view:"files" as View,icon:BriefcaseBusiness},{title:"Modifier mon profil",sub:"Mettre à jour votre nom",view:"profile" as View,icon:Settings2}].map(a=>{const I=a.icon;return <button key={a.title} onClick={()=>setView(a.view)} className="flex items-center gap-3 rounded-xl border border-white/[.08] p-4 text-left hover:border-white/20"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[.05] text-accent-2"><I className="h-5 w-5"/></span><span className="min-w-0 flex-1"><span className="block text-sm font-medium text-white">{a.title}</span><span className="mt-1 block text-xs text-white/40">{a.sub}</span></span><ArrowUpRight className="h-4 w-4 text-white/35"/></button>})}</div><button onClick={()=>setSupportOpen(true)} className="mt-4 w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white">Contacter l’équipe ATLAS</button></aside></div>
      </section>}
      {view==="projects"&&<section className="mt-6 space-y-4"><div><h2 className="text-2xl font-semibold text-white">Mes projets</h2><p className={"mt-1 "+muted}>Avancement, étapes et fichiers livrés par projet.</p></div>{loading?<p className={panel+" p-6 "+muted}>Chargement…</p>:error?<p className={panel+" p-6 text-red-200"}>{error} <button className="underline" onClick={()=>setRetry(v=>v+1)}>Réessayer</button></p>:projects.length?<div className="grid gap-4">{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</div>:<div className={panel+" p-8 text-center"}><FolderKanban className="mx-auto h-8 w-8 text-accent-2"/><h3 className="mt-3 font-semibold text-white">Aucun projet pour le moment</h3><p className={"mt-2 "+muted}>Lorsqu’un projet sera lancé avec ATLAS, son suivi apparaîtra ici.</p><a href="/#services" className="mt-4 inline-block text-sm text-accent-2 underline">Découvrir les services</a></div>}</section>}
      {view==="invoices"&&<section className="mt-6 space-y-4"><div><h2 className="text-2xl font-semibold text-white">Factures et paiements</h2><p className={"mt-1 "+muted}>Consultez les factures émises et leurs statuts.</p></div><Invoices/></section>}
      {view==="files"&&<section className="mt-6 space-y-4"><div><h2 className="text-2xl font-semibold text-white">Mes fichiers</h2><p className={"mt-1 "+muted}>Retrouvez et téléchargez les livrables rattachés à vos projets.</p></div>{files.length?<div className={panel+" p-5 sm:p-6"}><Deliverables items={files}/></div>:<div className={panel+" p-8 text-center"}><BriefcaseBusiness className="mx-auto h-8 w-8 text-accent-2"/><h3 className="mt-3 font-semibold text-white">Aucun fichier disponible</h3><p className={"mt-2 "+muted}>Les fichiers apparaîtront ici au fur et à mesure de l’avancement de vos projets.</p><button onClick={()=>setView("projects")} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-2">Consulter mes projets <ArrowUpRight className="h-4 w-4"/></button></div>}</section>}
      {view==="profile"&&<section className={"mt-6 max-w-2xl "+panel+" p-6 sm:p-8"}><div className="mb-6"><h2 className="text-2xl font-semibold text-white">Mon profil client</h2><p className={"mt-2 "+muted}>Gérez les informations de base de votre compte.</p></div><form onSubmit={saveProfile} className="space-y-5"><label className="block text-sm text-white/60">Nom complet<input value={name} onChange={e=>setName(e.target.value)} required minLength={2} maxLength={120} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none focus:border-accent"/></label><label className="block text-sm text-white/60">Adresse e-mail<input readOnly value={user.email} className="mt-2 w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-white/40"/></label>{profileMessage&&<p className="text-sm text-accent-2">{profileMessage}</p>}<button disabled={saving} className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white disabled:opacity-50">{saving?"Enregistrement…":"Enregistrer les modifications"}</button></form></section>}
      <footer className="mt-10 flex flex-col gap-2 border-t border-white/[.08] pt-5 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between"><span>ATLAS · Votre espace de suivi</span><button onClick={()=>setSupportOpen(true)} className="inline-flex items-center gap-2 text-white/55 hover:text-white"><CircleHelp className="h-4 w-4"/> Besoin d’aide ?</button></footer>
    </div><SupportModal open={supportOpen} onClose={()=>setSupportOpen(false)} projects={projects}/>
  </main>;
}
