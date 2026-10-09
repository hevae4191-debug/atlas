"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Boutique", href: "/boutique" }, { label: "Freelances", href: "/freelances" },
  { label: "Partenariats", href: "/#partenariats" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="/" className="flex items-center gap-3">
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
        </a>

        <ul className="flex items-center gap-4 text-sm sm:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}