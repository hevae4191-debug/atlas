"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Boutique", href: "/boutique" },
  { label: "Freelances", href: "/freelances" },
  { label: "Espace Client", href: "/#espace-client-info" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = scrolled
    ? "group relative py-2 text-[13px] font-semibold text-white/65 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    : "group relative py-2 text-[13px] font-semibold text-[#3d394b]/80 transition-colors duration-200 hover:text-[#171622] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <motion.header
      className={scrolled
        ? "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#171526]/90 shadow-[0_10px_40px_-28px_rgba(0,0,0,.55)] backdrop-blur-2xl transition-all duration-300"
        : "fixed inset-x-0 top-0 z-50 border-b border-[#171622]/[0.08] bg-[#f3f0e7]/90 backdrop-blur-xl transition-all duration-300"}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <nav aria-label="Navigation principale" className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="ATLAS, accueil">
          <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#171526] shadow-sm sm:h-11 sm:w-11">
            <Image src="/logo.jpeg" alt="" fill sizes="44px" className="object-contain p-0.5 transition-transform duration-500 group-hover:scale-105" priority />
          </span>
          <span className="min-w-0">
            <span className={scrolled ? "block text-lg font-bold leading-none tracking-[0.15em] text-white sm:text-xl" : "block text-lg font-bold leading-none tracking-[0.15em] text-[#171622] sm:text-xl"}>ATLAS</span>
            <span className={scrolled ? "mt-1 hidden text-[9px] uppercase tracking-[0.2em] text-white/40 sm:block" : "mt-1 hidden text-[9px] uppercase tracking-[0.2em] text-[#777281] sm:block"}>Talent marketplace</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
                <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-[#8b76ff] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/connexion" className={scrolled ? "rounded-full px-4 py-2.5 text-[13px] font-semibold text-white/70 transition hover:text-white" : "rounded-full px-4 py-2.5 text-[13px] font-semibold text-[#3d394b]/80 transition hover:text-[#171622]"}>
            Connexion
          </Link>
          <Link href="/freelances" className={scrolled
            ? "group inline-flex items-center gap-2 rounded-full bg-[#dff76a] px-5 py-3 text-[13px] font-bold text-[#201d32] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e8fb8b]"
            : "group inline-flex items-center gap-2 rounded-full bg-[#171622] px-5 py-3 text-[13px] font-bold text-white shadow-[0_10px_28px_-16px_rgba(23,22,34,.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#2b2840]"}>
            Trouver un talent
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button type="button" className={scrolled
          ? "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/[0.1] lg:hidden"
          : "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171622]/15 bg-white/60 text-[#171622] transition hover:bg-white lg:hidden"}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="atlas-mobile-nav" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div id="atlas-mobile-nav" className="overflow-hidden border-t border-white/10 bg-[#171526]/97 backdrop-blur-2xl lg:hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease: "easeOut" }}>
            <nav aria-label="Navigation mobile" className="mx-auto max-w-[1440px] px-5 pb-5 pt-3 sm:px-8">
              <ul className="flex flex-col gap-1">
                {links.map((link, index) => (
                  <motion.li key={link.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22, delay: index * 0.035 }}>
                    <Link href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white">
                      {link.label}<ArrowUpRight className="h-4 w-4 text-white/35" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <Link href="/connexion" onClick={() => setOpen(false)} className="rounded-full border border-white/15 px-4 py-3 text-center text-sm font-semibold text-white/80">Connexion</Link>
                <Link href="/freelances" onClick={() => setOpen(false)} className="rounded-full bg-[#dff76a] px-4 py-3 text-center text-sm font-bold text-[#201d32]">Trouver un talent</Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
