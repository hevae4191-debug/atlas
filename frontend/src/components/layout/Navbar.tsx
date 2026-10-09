"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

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
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = "text-muted transition-colors hover:text-foreground";

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative block h-16 w-16 overflow-hidden rounded-xl bg-black md:h-24 md:w-24">
            <Image
              src="/logo.jpeg"
              alt="Logo ATLAS"
              fill
              sizes="96px"
              className="object-contain"
              priority
            />
          </span>
          <span className="text-2xl font-bold tracking-tight md:text-3xl">
            ATLAS
          </span>
        </Link>

        <ul className="hidden items-center gap-6 text-sm lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/connexion"
            className="rounded-full border border-border px-5 py-2 text-sm hover:border-accent"
          >
            Connexion
          </Link>
          <Link
            href="/inscription"
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white"
          >
            Créer un compte
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg border border-border p-2 lg:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col gap-1 px-4 pb-4 text-base sm:px-6">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-3 ${linkClass}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-3">
                <Link
                  href="/inscription"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-accent px-5 py-3 text-center font-medium text-white"
                >
                  Créer un compte
                </Link>
                <Link
                  href="/connexion"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-border px-5 py-3 text-center"
                >
                  Connexion
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}