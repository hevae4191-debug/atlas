import Link from "next/link";
import { COMPANY } from "@/data/legal";

export default function Footer() {
  const link = "text-muted transition-colors hover:text-foreground";
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold tracking-tight">ATLAS</p>
          <p className="mt-3 text-sm text-muted">
            Solutions digitales clé en main et sur mesure.
          </p>
          <p className="mt-3 text-sm text-muted">
            {COMPANY.address}
            <br />
            {COMPANY.phone}
            <br />
            {COMPANY.email}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider">
            Navigation
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li>
              <Link href="/#services" className={link}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/boutique" className={link}>
                Boutique
              </Link>
            </li>
            <li>
              <Link href="/#partenariats" className={link}>
                Partenariats
              </Link>
            </li>
            <li>
              <Link href="/#contact" className={link}>
                Contact
              </Link>
            </li>
            <li>
              <Link href="/connexion" className={link}>
                Espace Client
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider">
            Informations légales
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li>
              <Link href="/legal/mentions-legales" className={link}>
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/legal/confidentialite" className={link}>
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link href="/legal/conditions" className={link}>
                Conditions d&apos;utilisation
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl text-xs text-muted">
        © {new Date().getFullYear()} ATLAS. Tous droits réservés.
      </p>
    </footer>
  );
}