"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { LayoutGrid, ShieldCheck } from "lucide-react";

export type WorkspaceNavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export default function WorkspaceRail({
  mode,
  items,
  active,
  initials,
  onSelect,
}: {
  mode: "client" | "freelance";
  items: WorkspaceNavItem[];
  active: string;
  initials: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside
      aria-label={mode === "client" ? "Navigation client" : "Navigation freelance"}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-[1.6rem] border border-white/[.09] bg-[#090a12]/90 px-2.5 py-3 shadow-[0_24px_80px_-35px_rgba(0,0,0,.95)] backdrop-blur-2xl xl:flex"
    >
      <Link
        href="/"
        aria-label="ATLAS, accueil"
        className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-700 text-lg font-black text-white shadow-lg shadow-violet-500/20"
      >
        A
      </Link>
      <div className="mb-1 h-px w-8 bg-white/10" />
      <nav className="flex flex-col items-center gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={selected ? "page" : undefined}
              title={item.label}
              onClick={() => onSelect(item.id)}
              className={[
                "group relative flex h-11 w-11 items-center justify-center rounded-2xl border transition duration-200",
                selected
                  ? "border-violet-300/25 bg-gradient-to-br from-violet-500/25 to-indigo-500/15 text-violet-100 shadow-lg shadow-violet-500/10"
                  : "border-transparent text-white/40 hover:border-white/10 hover:bg-white/[.05] hover:text-white/90",
              ].join(" ")}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
              <span className="pointer-events-none absolute left-[3.35rem] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#10111a] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
      <div className="my-1 h-px w-8 bg-white/10" />
      <div
        aria-label={mode === "client" ? "Compte client" : "Compte freelance"}
        title={mode === "client" ? "Compte client" : "Compte freelance"}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-300/25 bg-gradient-to-br from-violet-400 to-indigo-700 text-xs font-bold text-white shadow-md shadow-violet-500/15"
      >
        {initials || <LayoutGrid className="h-4 w-4" />}
      </div>
      <div title="Espace privé" className="flex h-8 w-8 items-center justify-center rounded-xl text-white/25">
        <ShieldCheck className="h-4 w-4" />
      </div>
    </aside>
  );
}
