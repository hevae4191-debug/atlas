"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import s from "./jigi-hero.module.css";

type Tier = "static" | "lite" | "full";

type NetInfo = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", cb: () => void) => void;
  removeEventListener?: (type: "change", cb: () => void) => void;
};
type Nav = Navigator & { connection?: NetInfo; deviceMemory?: number };

// Niveau d'animation : statique si l'utilisateur réduit les animations,
// léger si connexion lente / économie de données / peu de mémoire, sinon complet.
function detectTier(): Tier {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "static";
  }
  const nav = navigator as Nav;
  const c = nav.connection;
  const slow =
    Boolean(c?.saveData) ||
    /^(slow-2g|2g|3g)$/.test(c?.effectiveType ?? "") ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2);
  return slow ? "lite" : "full";
}

function subscribe(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const c = (navigator as Nav).connection;
  mq.addEventListener("change", cb);
  c?.addEventListener?.("change", cb);
  return () => {
    mq.removeEventListener("change", cb);
    c?.removeEventListener?.("change", cb);
  };
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const VARS = ["--p", "--a", "--b", "--k", "--s"];

export default function JigiHero() {
  // Côté serveur et à l'hydratation : « static » (contenu complet, aucune animation).
  const tier = useSyncExternalStore<Tier>(subscribe, detectTier, () => "static");
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (tier !== "full") return;
    const scene = sceneRef.current;
    if (!scene) return;

    let top = 0;
    let span = 1;
    let target = 0;
    let cur = 0;
    let raf = 0;

    const measure = () => {
      top = scene.getBoundingClientRect().top + window.scrollY;
      span = Math.max(1, scene.offsetHeight - window.innerHeight);
    };
    // Une seule valeur de progression (p) ; les autres en sont dérivées.
    const apply = (p: number) => {
      const st = scene.style;
      st.setProperty("--p", p.toFixed(4));
      st.setProperty("--a", clamp(p / 0.3).toFixed(4));
      st.setProperty("--b", clamp((p - 0.02) / 0.26).toFixed(4));
      st.setProperty("--k", clamp((p - 0.2) / 0.7).toFixed(4));
      st.setProperty("--s", clamp((p - 0.4) / 0.2).toFixed(4));
    };
    const loop = () => {
      cur += (target - cur) * 0.14; // lissage : le mouvement rattrape le doigt en douceur
      if (Math.abs(target - cur) < 0.0004) cur = target;
      apply(cur);
      raf = cur === target ? 0 : requestAnimationFrame(loop);
    };
    const onScroll = () => {
      target = clamp((window.scrollY - top) / span);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    target = clamp((window.scrollY - top) / span);
    cur = target;
    apply(cur);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      VARS.forEach((v) => scene.style.removeProperty(v));
    };
  }, [tier]);

  const line = (i: number): CSSProperties => ({ ["--i" as string]: i });

  return (
    <section
      ref={sceneRef}
      className={`${s.scene} ${s[tier]}`}
      aria-label="Présentation"
    >
      <div className={s.stage}>
        <div className={s.dusk} aria-hidden="true" />
        <div className={s.light} aria-hidden="true" />
        <div className={`${s.pl} ${s.p1}`} aria-hidden="true" />
        <div className={`${s.pl} ${s.p2}`} aria-hidden="true" />
        <div className={`${s.pl} ${s.p3}`} aria-hidden="true" />
        <div className={s.obj} aria-hidden="true">
          <div className={s.float}>
            <div className={s.sunw}>
              <div className={s.sun} />
            </div>
            <div className={`${s.bw} ${s.bw1}`}>
              <div className={`${s.band} ${s.b1}`} />
            </div>
            <div className={`${s.bw} ${s.bw2}`}>
              <div className={`${s.band} ${s.b2}`} />
            </div>
            <div className={`${s.bw} ${s.bw3}`}>
              <div className={`${s.band} ${s.b3}`} />
            </div>
          </div>
        </div>
        <div className={s.vig} aria-hidden="true" />
        <div className={s.grain} aria-hidden="true" />

        <div className={s.copy}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <span style={line(0)}>Trouvez.</span>
              <span style={line(1)}>Engagez.</span>
              <span style={line(2)}>Facturez.</span>
            </h1>
            <p className={`${s.lede} ${s.fxb}`}>
              {"Prestataires, projets et factures au même endroit. Pensé pour l’Afrique francophone."}
            </p>
            <div className={`${s.cta} ${s.fxb}`}>
              <Link href="/freelances" className={`${s.btn} ${s.btnP}`}>
                Trouver un prestataire
              </Link>
              <Link
                href="/inscription?next=/espace-freelance"
                className={`${s.btn} ${s.btnS}`}
              >
                Proposer mes services
              </Link>
            </div>
            <p className={s.s2b}>
              {"Un seul compte pour trouver, travailler et être payé."}
            </p>
          </div>
        </div>

        <div className={s.s2}>
          <div className={s.wrap}>
            <p>{"Un seul compte pour trouver, travailler et être payé."}</p>
          </div>
        </div>
        <div className={s.fade} aria-hidden="true" />
      </div>
    </section>
  );
}
