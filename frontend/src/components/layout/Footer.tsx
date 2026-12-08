import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/legal";

const navigation = [
  { label: "Services", href: "/#services" },
  { label: "Boutique", href: "/boutique" },
  { label: "Freelances", href: "/freelances" },
  { label: "Partenariats", href: "/#partenariats" },
  { label: "Contact", href: "/#contact" },
];

const legal = [
  { label: "Mentions légales", href: "/legal/mentions-legales" },
  { label: "Confidentialité", href: "/legal/confidentialite" },
  { label: "Conditions d'utilisation", href: "/legal/conditions" },
];

export default function Footer() {
  const link =
    "w-fit text-sm text-white/45 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#060609] px-5 pb-7 pt-14 sm:px-8 sm:pt-16 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1fr] lg:gap-10">
          <div>
            <Link href="/" className="group flex w-fit items-center gap-3" aria-label="ATLAS, accueil">
              <span className="relative block h-11 w-11 overflow-hidden rounded-xl border border-white/10 bg-black">
                <Image src="/logo.jpeg" alt="" fill sizes="44px" className="object-contain p-0.5 transition-transform duration-300 group-hover:scale-105" />
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-[0.16em] text-white">ATLAS</span>
                <span className="mt-0.5 block text-[9px] uppercase tracking-[0.22em] text-white/35">Studio digital</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">
              Des solutions digitales, créatives et concrètes pour structurer votre présence et accompagner vos ambitions.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a href={`mailto:${COMPANY.email}`} className="group flex w-fit items-center gap-2 text-xs text-white/40 transition hover:text-white/75">
                <Mail className="h-3.5 w-3.5" /> {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="group flex w-fit items-center gap-2 text-xs text-white/40 transition hover:text-white/75">
                <Phone className="h-3.5 w-3.5" /> {COMPANY.phone}
              </a>
              <span className="flex w-fit items-center gap-2 text-xs text-white/40">
                <MapPin className="h-3.5 w-3.5" /> {COMPANY.address}
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">Navigation</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">Votre espace</h2>
            <ul className="mt-5 flex flex-col gap-3">
              <li><Link href="/connexion" className={link}>Espace client</Link></li>
              <li><Link href="/inscription" className={link}>Créer un compte</Link></li>
              <li><Link href="/connexion?next=/espace-freelance" className={link}>Espace freelance</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">Informations</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {legal.map((item) => (
                <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>
              ))}
            </ul>
            <Link href="/#contact" className="group mt-7 inline-flex items-center gap-2 text-xs font-semibold text-white/65 transition hover:text-white">
              Un projet en tête ? <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-5 text-[10px] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ATLAS. Tous droits réservés.</p>
          <p className="tracking-[0.12em]">CONÇU AVEC INTENTION · BAMAKO, MALI</p>
        </div>
      </div>
    </footer>
  );
}