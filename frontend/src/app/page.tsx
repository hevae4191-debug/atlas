import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Compass,
  GraduationCap,
  Layers3,
  PlayCircle,
  Sparkles,
  Users,
} from "lucide-react";
import PlatformShell from "@/components/platform/PlatformShell";

const universes = [
  {
    id: "library",
    number: "01",
    title: "Library",
    status: "Disponible en aperçu",
    description: "Des logiciels, projets open source et ressources numériques documentés, sélectionnés et reliés à leurs sources.",
    icon: BookOpen,
    href: "/library",
    action: "Explorer Library",
    available: true,
  },
  {
    id: "ai",
    number: "02",
    title: "AI",
    status: "Disponible en aperçu",
    description: "Un répertoire d’assistants, de modèles, de workflows, de prompts et d’outils d’automatisation.",
    icon: Bot,
    href: "/ai",
    action: "Découvrir ATLAS AI",
    available: true,
  },
  {
    id: "discover",
    number: "03",
    title: "Discover",
    status: "Phase 2",
    description: "Trouver une ressource à partir d’un besoin, comparer les options et construire des sélections.",
    icon: Compass,
    href: "#univers",
    action: "Bientôt disponible",
    available: false,
  },
  {
    id: "academy",
    number: "04",
    title: "Academy",
    status: "Phase 2",
    description: "Des guides, parcours pratiques et formations pour progresser dans les métiers numériques.",
    icon: GraduationCap,
    href: "#univers",
    action: "Bientôt disponible",
    available: false,
  },
  {
    id: "studio",
    number: "05",
    title: "Studio",
    status: "Phase 3",
    description: "Un espace pour publier, organiser et développer les activités des créateurs.",
    icon: Layers3,
    href: "#univers",
    action: "Bientôt disponible",
    available: false,
  },
  {
    id: "drama",
    number: "06",
    title: "Drama",
    status: "Phase 3",
    description: "Un univers de séries, de courts formats et de créations audiovisuelles africaines.",
    icon: PlayCircle,
    href: "#univers",
    action: "Bientôt disponible",
    available: false,
  },
];

export default function HomePage() {
  return (
    <PlatformShell>
      <section className="platform-hero">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="shell-width platform-hero-content">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-pulse" /> UNE PLATEFORME · PLUSIEURS UNIVERS</div>
            <h1>Explore ton<br /><span>univers numérique.</span></h1>
            <p className="hero-description">
              Ressources numériques, outils IA et nouveaux espaces de création. ATLAS rassemble ce qui aide à apprendre, expérimenter et construire.
            </p>
            <div className="hero-actions">
              <Link href="/library" className="button-primary">
                Explorer Library <ArrowDownRight size={17} />
              </Link>
              <Link href="/ai" className="button-secondary">
                Découvrir ATLAS AI <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-principles">
              <span><ShieldIcon /> Ressources sélectionnées</span>
              <span><ShieldIcon /> Sources identifiées</span>
              <span><ShieldIcon /> Une plateforme évolutive</span>
            </div>
          </div>

          <div className="hero-orbit" aria-label="Les six univers ATLAS">
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <div className="orbit-core">
              <span className="orbit-core-mark">A</span>
              <strong>ATLAS</strong>
              <small>Explore · Create · Connect</small>
            </div>
            <div className="orbit-node orbit-node-library"><BookOpen size={18} /><span>Library</span></div>
            <div className="orbit-node orbit-node-ai"><Bot size={18} /><span>AI</span></div>
            <div className="orbit-node orbit-node-discover"><Compass size={18} /><span>Discover</span></div>
            <div className="orbit-node orbit-node-academy"><GraduationCap size={18} /><span>Academy</span></div>
            <div className="orbit-node orbit-node-studio"><Layers3 size={18} /><span>Studio</span></div>
            <div className="orbit-node orbit-node-drama"><PlayCircle size={18} /><span>Drama</span></div>
          </div>
        </div>
        <div className="shell-width hero-bottomline">
          <span>01 / 06 univers en développement</span>
          <span>Une expérience pensée mobile en premier</span>
        </div>
      </section>

      <section className="intro-strip">
        <div className="shell-width intro-strip-inner">
          <Sparkles size={19} />
          <p><strong>Un seul point de départ.</strong> Explore des ressources vérifiées, découvre les outils qui existent et garde tes trouvailles au même endroit.</p>
          <ArrowRight size={18} className="intro-arrow" />
        </div>
      </section>

      <section className="universe-section shell-width" id="univers">
        <div className="section-heading">
          <div>
            <span className="section-kicker">L’ÉCOSYSTÈME ATLAS</span>
            <h2>Six univers.<br /><span>Une même direction.</span></h2>
          </div>
          <p>ATLAS se construit par étapes. Les espaces affichés comme « bientôt disponibles » ne sont pas encore ouverts au public.</p>
        </div>

        <div className="universe-grid">
          {universes.map((universe) => {
            const Icon = universe.icon;
            return (
              <article className={universe.available ? "universe-card available" : "universe-card future"} key={universe.id}>
                <div className="universe-card-top">
                  <span className="universe-number">{universe.number}</span>
                  <span className="universe-status">{universe.status}</span>
                </div>
                <div className="universe-icon"><Icon size={21} /></div>
                <h3>{universe.title}</h3>
                <p>{universe.description}</p>
                {universe.available ? (
                  <Link href={universe.href} className="universe-link">
                    {universe.action} <ArrowUpRight size={16} />
                  </Link>
                ) : (
                  <span className="universe-link muted">{universe.action}</span>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="platform-note-section">
        <div className="shell-width platform-note">
          <div className="platform-note-icon"><Users size={21} /></div>
          <div>
            <span className="section-kicker">UNE APPROCHE OUVERTE</span>
            <h2>Les bonnes sources avant les promesses.</h2>
            <p>ATLAS distingue clairement les ressources référencées, les services externes et les fonctions réellement disponibles sur la plateforme. La confiance se construit avec des informations traçables.</p>
          </div>
          <Link href="/library" className="button-secondary">Voir la sélection <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="closing-section shell-width">
        <span className="section-kicker">LE VOYAGE COMMENCE ICI</span>
        <h2>Découvre. Apprends.<br /><span>Construis la suite.</span></h2>
        <p>Commence par Library ou explore le répertoire ATLAS AI.</p>
        <div className="hero-actions">
          <Link href="/library" className="button-primary">Entrer dans Library <ArrowDownRight size={17} /></Link>
          <Link href="/ai" className="button-secondary">Ouvrir ATLAS AI <ArrowRight size={16} /></Link>
        </div>
      </section>
    </PlatformShell>
  );
}

function ShieldIcon() {
  return <span className="principle-dot" aria-hidden="true" />;
}
