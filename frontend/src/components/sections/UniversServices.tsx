import Link from "next/link";
import { CATEGORIES, type Category } from "@/lib/freelance-api";
import s from "./univers.module.css";

// Les catégories affichées viennent de CATEGORIES (lib/freelance-api.ts), la
// source unique de ce que la plateforme gère. Si une catégorie est ajoutée là,
// TypeScript oblige à écrire sa description ici : la section ne peut pas
// annoncer autre chose que ce qui existe.
const NOTES: Record<Category, string> = {
  logo: "Une identité visuelle pour votre marque ou votre activité.",
  affiche: "Des visuels pour vos événements et vos campagnes.",
  flyer: "Des supports à imprimer ou à partager en ligne.",
  snapchat: "Des filtres sur mesure pour votre marque ou votre événement.",
  autre: "Une autre création ? Décrivez-la au prestataire.",
};

type Feature = { title: string; text: string };

// Fonctions réellement présentes dans le projet.
const AVAILABLE: Feature[] = [
  {
    title: "Prestations et commandes",
    text: "Publiez vos prestations en trois formules et suivez chaque commande, de la demande à la livraison.",
  },
  {
    title: "Livraison de fichiers",
    text: "Remettez vos créations à vos clients depuis la commande.",
  },
  {
    title: "Avis",
    text: "Recevez des avis liés à de vraies commandes.",
  },
  {
    title: "Suivi de projet, livrables et factures",
    text: "Côté client : suivez l’avancement, téléchargez les livrables et consultez vos factures.",
  },
];

// Fonctions annoncées mais pas encore construites. Aucune date promise.
const PREPARING: Feature[] = [
  {
    title: "Gestion des clients",
    text: "Un carnet de clients avec l’historique de chaque relation.",
  },
  {
    title: "Devis",
    text: "Créer et envoyer des devis, puis les transformer en commande.",
  },
  {
    title: "Factures émises",
    text: "Émettre vos propres factures et suivre leur paiement.",
  },
  {
    title: "Suivi des missions",
    text: "Un tableau pour organiser vos missions en cours.",
  },
];

export default function UniversServices() {
  return (
    <section id="univers" className={s.root} aria-label="Univers de services">
      {/* Univers 1 : indigo profond */}
      <div className={s.u1}>
        <span className={s.ghost} aria-hidden="true">
          Créer
        </span>
        <div className={s.inner}>
          <p className={s.tag}>
            <span className={`${s.pill} ${s.pillOn}`}>Disponible</span>
            Freelances et services numériques
          </p>
          <h2 className={s.h2}>
            {"Trouvez le créateur de votre prochain visuel."}
          </h2>
          <div className={s.split}>
            <div className={s.lead}>
              <p>
                {"Designers, graphistes et créateurs du Mali et d’Afrique de l’Ouest publient leurs prestations. Comparez les formules, commandez, et suivez chaque commande jusqu’à la livraison."}
              </p>
              <div className={s.cta}>
                <Link href="/freelances" className={`${s.btn} ${s.btnLight}`}>
                  Parcourir les prestataires
                </Link>
                <Link
                  href="/inscription?next=/espace-freelance"
                  className={`${s.btn} ${s.btnGhostLight}`}
                >
                  Proposer mes services
                </Link>
              </div>
            </div>
            <ul className={s.index}>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href="/freelances" className={s.item}>
                    <span className={s.itemName}>{c.label}</span>
                    <span className={s.itemNote}>{NOTES[c.id]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Univers 2 : ivoire, comme une feuille posée sur la première */}
      <div className={s.u2}>
        <span className={s.ghost2} aria-hidden="true">
          Gérer
        </span>
        <div className={s.inner2}>
          <p className={s.tag2}>
            <span className={`${s.pill} ${s.pillSoon}`}>En construction</span>
            Outils pour les indépendants
          </p>
          <h2 className={s.h2b}>{"Les outils pour gérer votre activité."}</h2>
          <p className={s.lead2}>
            {"JIGI veut réunir dans un seul espace ce qu’un indépendant utilise chaque jour. Voici ce qui fonctionne aujourd’hui, et ce qui arrive."}
          </p>
          <div className={s.cols}>
            <div className={s.colOn}>
              <h3 className={s.h3}>{"Disponible aujourd’hui"}</h3>
              <ul className={s.feats}>
                {AVAILABLE.map((f) => (
                  <li key={f.title}>
                    <p className={s.ft}>{f.title}</p>
                    <p className={s.fx}>{f.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.colSoon}>
              <h3 className={s.h3}>En préparation</h3>
              <ul className={s.feats}>
                {PREPARING.map((f) => (
                  <li key={f.title}>
                    <p className={s.ft}>{f.title}</p>
                    <p className={s.fx}>{f.text}</p>
                  </li>
                ))}
              </ul>
              <p className={s.note}>
                {"Ces outils ne sont pas encore disponibles. Aucune date n’est annoncée."}
              </p>
            </div>
          </div>
          <div className={s.cta2}>
            <Link href="/inscription" className={`${s.btn} ${s.btnBlue}`}>
              Créer un compte
            </Link>
            <Link href="/connexion" className={`${s.btn} ${s.btnGhostDark}`}>
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
