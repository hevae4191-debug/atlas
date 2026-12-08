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
  { label: "Partenariats", href: "/#partenariats" },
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

  const linkClass =
    "group relative py-2 text-[13px] font-medium text-white/60 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? "border-white/[0.09] bg-[#08080d]/85 shadow-[0_10px_40px_-28px_rgba(0,0,0,.9)] backdrop-blur-2xl"
          : "border-transparent bg-gradient-to-b from-[#07070b]/85 to-transparent"
      }`}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10"
      >
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label="ATLAS, accueil">
          <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black sm:h-11 sm:w-11">
            <Image src="/logo.jpeg" alt="" fill sizes="44px" className="object-contain p-0.5 transition-transform duration-500 group-hover:scale-105" priority />
          </span>
          <span className="min-w-0">
            <span className="block text-lg font-semibold leading-none tracking-[0.16em] text-white sm:text-xl">ATLAS</span>
            <span className="mt-1 hidden text-[9px] uppercase tracking-[0.22em] text-white/35 sm:block">Studio digital</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
                <span aria-hidden="true" className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/connexion"
            className="rounded-full px-4 py-2.5 text-[13px] font-medium text-white/65 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Connexion
          </Link>
          <Link
            href="/inscription"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0a0a10] transition duration-200 hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Créer un compte
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:bg-white/[0.09] lg:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="atlas-mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="atlas-mobile-nav"
            className="overflow-hidden border-t border-white/[0.08] bg-[#08080d]/95 backdrop-blur-2xl lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <nav aria-label="Navigation mobile" className="mx-auto max-w-7xl px-5 pb-5 pt-3 sm:px-8">
              <ul className="flex flex-col gap-1">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: index * 0.035 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-white/70 transition-colors hover:bg-white/[0.05] hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-4 w-4 text-white/25" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4">
                <Link href="/connexion" onClick={() => setOpen(false)} className="rounded-full border border-white/12 px-4 py-3 text-center text-sm font-medium text-white/75">
                  Connexion
                </Link>
                <Link href="/inscription" onClick={() => setOpen(false)} className="rounded-full bg-white px-4 py-3 text-center text-sm font-semibold text-[#0a0a10]">
                  Créer un compte
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
