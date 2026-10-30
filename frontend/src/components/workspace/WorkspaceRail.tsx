"use client";

import { useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { LayoutGrid, MoreHorizontal, ShieldCheck } from "lucide-react";

export type WorkspaceNavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

export default function WorkspaceRail({
  mode,
  items,
  mobileItems,
  active,
  initials,
  onSelect,
}: {
  mode: "client" | "freelance";
  items: WorkspaceNavItem[];
  mobileItems?: WorkspaceNavItem[];
  active: string;
  initials: string;
  onSelect: (id: string) => void;
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const primaryItems = mobileItems ?? items.slice(0, 4);
  const primaryIds = new Set(primaryItems.map((item) => item.id));
  const extraItems = items.filter((item) => !primaryIds.has(item.id));
  const activeInMore = extraItems.some((item) => item.id === active);

  function select(id: string) {
    onSelect(id);
    setMoreOpen(false);
  }

  return (
    <>
      <aside
        aria-label={mode === "client" ? "Navigation client" : "Navigation freelance"}
        className="fixed bottom-3 left-3 right-3 top-auto z-40 hidden translate-y-0 flex-row items-center justify-start gap-1 overflow-x-auto rounded-[1.6rem] border border-white/[.09] bg-[#090a12]/95 px-2 py-2 shadow-[0_24px_80px_-35px_rgba(0,0,0,.95)] backdrop-blur-2xl sm:left-5 sm:right-5 xl:bottom-auto xl:left-4 xl:right-auto xl:top-1/2 xl:flex xl:-translate-y-1/2 xl:flex-col xl:items-center xl:gap-3 xl:overflow-visible xl:px-2.5 xl:py-3"
      >
        <Link
          href="/"
          aria-label="ATLAS, accueil"
          className="mb-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-700 text-lg font-black text-white shadow-lg shadow-violet-500/20 xl:mb-2 xl:h-11 xl:w-11"
        >
          A
        </Link>
        <div className="mx-1 h-8 w-px shrink-0 bg-white/10 xl:mx-0 xl:my-1 xl:h-px xl:w-8" />
        <nav className="flex min-w-0 flex-row items-center gap-1 xl:flex-col xl:gap-2">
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
                onClick={() => select(item.id)}
                className={[
                  "group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition duration-200 xl:h-11 xl:w-11",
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
        <div className="mx-1 h-8 w-px shrink-0 bg-white/10 xl:mx-0 xl:my-1 xl:h-px xl:w-8" />
        <div
          aria-label={mode === "client" ? "Compte client" : "Compte freelance"}
          title={mode === "client" ? "Compte client" : "Compte freelance"}
          className="ml-auto hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-300/25 bg-gradient-to-br from-violet-400 to-indigo-700 text-xs font-bold text-white shadow-md shadow-violet-500/15 xl:ml-0 xl:flex"
        >
          {initials || <LayoutGrid className="h-4 w-4" />}
        </div>
        <div title="Espace privé" className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white/25 xl:flex">
          <ShieldCheck className="h-4 w-4" />
        </div>
      </aside>

      <aside className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+.5rem)] z-50 xl:hidden">
        {moreOpen && extraItems.length > 0 && (
          <div
            role="group"
            aria-label="Autres rubriques"
            className="absolute bottom-[calc(100%+.65rem)] right-0 w-60 overflow-hidden rounded-2xl border border-white/10 bg-[#10111a]/[.98] p-2 shadow-[0_24px_70px_-25px_rgba(0,0,0,.95)] backdrop-blur-2xl"
          >
            <p className="px-3 pb-2 pt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-white/35">Autres rubriques</p>
            {extraItems.map((item) => {
              const Icon = item.icon;
              const selected = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={selected ? "page" : undefined}
                  onClick={() => select(item.id)}
                  className={[
                    "flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm transition",
                    selected ? "bg-violet-500/15 text-violet-100" : "text-white/65 hover:bg-white/[.05] hover:text-white",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <nav
          aria-label={mode === "client" ? "Navigation principale client" : "Navigation principale freelance"}
          className="flex items-stretch gap-1 rounded-[1.55rem] border border-white/10 bg-[#090a12]/[.97] p-2 shadow-[0_24px_70px_-32px_rgba(0,0,0,.95)] backdrop-blur-2xl"
        >
          {primaryItems.map((item) => {
            const Icon = item.icon;
            const selected = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={selected ? "page" : undefined}
                onClick={() => select(item.id)}
                className={[
                  "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 transition duration-200",
                  selected ? "bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/20" : "text-white/40 hover:bg-white/[.05] hover:text-white/80",
                ].join(" ")}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.9} />
                <span className="max-w-full truncate text-[9px] font-semibold leading-none">{item.label}</span>
              </button>
            );
          })}
          {extraItems.length > 0 && (
            <button
              type="button"
              aria-label="Plus de rubriques"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((open) => !open)}
              className={[
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 transition",
                moreOpen || activeInMore ? "bg-violet-500/15 text-violet-100" : "text-white/40 hover:bg-white/[.05] hover:text-white/80",
              ].join(" ")}
            >
              <MoreHorizontal className="h-[18px] w-[18px]" />
              <span className="text-[9px] font-semibold leading-none">Plus</span>
            </button>
          )}
        </nav>
      </aside>
    </>
  );
}
