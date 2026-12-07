"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/platform/ThemeProvider";

const navigation = [
  { label: "Library", href: "/library" },
  { label: "AI", href: "/ai" },
  { label: "Discover", href: "/#univers", soon: true },
  { label: "Academy", href: "/#univers", soon: true },
];

export default function PlatformNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const { mode, setMode } = useTheme();

  const themeLabel = mode === "auto" ? "Automatique" : mode === "dark" ? "Nuit" : "Jour";

  return (
    <header className="platform-header">
      <nav className="platform-nav shell-width" aria-label="Navigation principale">
        <Link href="/" className="brand-lockup" aria-label="ATLAS, accueil">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span className="brand-word">
            <strong>ATLAS</strong>
            <small>Explore. Create. Connect.</small>
          </span>
        </Link>

        <div className="desktop-navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.soon ? "nav-link nav-link-soon" : "nav-link"}
              aria-label={item.soon ? item.label + ", bientôt disponible" : item.label}
            >
              {item.label}
              {item.soon ? <span className="soon-dot" aria-hidden="true" /> : null}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <div className="theme-control">
            <button
              type="button"
              className="theme-trigger"
              aria-expanded={themeOpen}
              aria-label={"Thème : " + themeLabel}
              onClick={() => setThemeOpen((open) => !open)}
            >
              {mode === "dark" ? <Moon size={16} /> : mode === "light" ? <Sun size={16} /> : <ChevronDown size={16} />}
              <span>{themeLabel}</span>
            </button>
            {themeOpen ? (
              <div className="theme-menu" role="group" aria-label="Choisir le thème">
                {(["auto", "dark", "light"] as const).map((value) => (
                  <button
                    type="button"
                    key={value}
                    className={mode === value ? "theme-option selected" : "theme-option"}
                    onClick={() => {
                      setMode(value);
                      setThemeOpen(false);
                    }}
                  >
                    {value === "auto" ? "Automatique" : value === "dark" ? "Mode nuit" : "Mode jour"}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <Link href="/connexion" className="nav-login">Connexion</Link>
          <Link href="/inscription" className="nav-signup">
            Créer un compte <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? "Fermer la navigation" : "Ouvrir la navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div className="mobile-navigation">
          <div className="shell-width mobile-navigation-inner">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="mobile-nav-link"
              >
                <span>{item.label}</span>
                {item.soon ? <span className="soon-label">Bientôt</span> : <ArrowUpRight size={15} />}
              </Link>
            ))}
            <div className="mobile-navigation-actions">
              <Link href="/connexion" onClick={() => setMenuOpen(false)}>Connexion</Link>
              <Link href="/inscription" onClick={() => setMenuOpen(false)}>Créer un compte</Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
