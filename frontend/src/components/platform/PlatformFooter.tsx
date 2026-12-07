import Link from "next/link";

export default function PlatformFooter() {
  return (
    <footer className="platform-footer">
      <div className="shell-width footer-main">
        <div>
          <Link href="/" className="brand-lockup footer-brand" aria-label="ATLAS, accueil">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span className="brand-word">
              <strong>ATLAS</strong>
              <small>Explore. Create. Connect.</small>
            </span>
          </Link>
          <p className="footer-description">
            Une plateforme pour découvrir les ressources numériques, explorer les outils IA et développer ses capacités créatives.
          </p>
        </div>
        <div className="footer-column">
          <strong>Explorer</strong>
          <Link href="/library">Library</Link>
          <Link href="/ai">ATLAS AI</Link>
          <Link href="/#univers">Les univers</Link>
        </div>
        <div className="footer-column">
          <strong>Compte</strong>
          <Link href="/connexion">Connexion</Link>
          <Link href="/inscription">Créer un compte</Link>
        </div>
        <div className="footer-column">
          <strong>Informations</strong>
          <Link href="/legal/mentions-legales">Mentions légales</Link>
          <Link href="/legal/confidentialite">Confidentialité</Link>
          <Link href="/legal/conditions">Conditions</Link>
        </div>
      </div>
      <div className="shell-width footer-bottom">
        <span>© {new Date().getFullYear()} ATLAS. Tous droits réservés.</span>
        <span>Une plateforme indépendante, pensée pour durer.</span>
      </div>
    </footer>
  );
}
