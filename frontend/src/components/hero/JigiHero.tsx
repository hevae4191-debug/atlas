"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import s from "./jigi-hero.module.css";

type Tier = "static" | "lite" | "full";

type NetInfo = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", cb: () => void) => void;
  removeEventListener?: (type: "change", cb: () => void) => void;
};
type Nav = Navigator & { connection?: NetInfo; deviceMemory?: number };

// static : animations réduites demandées. lite : connexion lente, économie de
// données ou peu de mémoire. full : le reste.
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

export default function JigiHero() {
  // Serveur et hydratation : « static ». Le niveau réel s'applique ensuite.
  const tier = useSyncExternalStore<Tier>(subscribe, detectTier, () => "static");
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (tier !== "full") return;
    const scene = sceneRef.current;
    if (!scene) return;
    const q = <T extends HTMLElement>(k: string) =>
      scene.querySelector<T>(`[data-fx="${k}"]`)!;
    const all = (k: string) =>
      Array.from(scene.querySelectorAll<HTMLElement>(`[data-fx="${k}"]`));

    const stage = q("stage");
    const lines = all("line");
    const fade = all("fade");
    const sun = q("sun");
    const bands = [q("bw1"), q("bw2"), q("bw3")];
    const pats = [q("p1"), q("p2"), q("p3")];
    const dusk = q("dusk");
    const s2 = q("s2");
    const s2p = q("s2p");
    const shade = q("shade");
    const inner = q("inner");

    // Les dimensions sont mesurées une fois, en pixels. On évite vh/innerHeight
    // pendant le défilement : sur iPhone ils changent quand la barre d'adresse
    // se replie, ce qui faisait « sauter » l'animation.
    let top = 0;
    let span = 1;
    let H = 1;
    let W = 1;
    let lastW = 0;
    let target = 0;
    let cur = 0;
    let raf = 0;
    const smooth = window.matchMedia("(pointer: fine)").matches;

    const measure = () => {
      H = stage.offsetHeight;
      W = stage.offsetWidth;
      span = Math.max(1, scene.offsetHeight - 2 * H); // distance d'animation
      top = scene.getBoundingClientRect().top + window.scrollY;
      lastW = window.innerWidth;
    };

    // y : défilement brut. p : progression de la scène (0 à 1).
    // c : progression du recouvrement par la section suivante (0 à 1).
    const apply = (y: number) => {
      const p = clamp((y - top) / span);
      const c = clamp((y - top - span) / H);
      const a = clamp(p / 0.3);
      const b = clamp((p - 0.02) / 0.26);
      const k = clamp((p - 0.2) / 0.7);
      const t = clamp((p - 0.4) / 0.2);

      lines.forEach((el, i) => {
        el.style.transform = `translate3d(0,${(a * -(110 + i * 20)).toFixed(1)}px,0)`;
        el.style.opacity = (1 - a).toFixed(3);
      });
      fade.forEach((el) => {
        el.style.transform = `translate3d(0,${(b * -70).toFixed(1)}px,0)`;
        el.style.opacity = (1 - b).toFixed(3);
      });
      sun.style.transform = `translate3d(0,${(-95 * p).toFixed(2)}%,0) scale(${(1 + 0.9 * p).toFixed(3)})`;
      bands[0].style.transform = `translate3d(${(0.24 * W * p).toFixed(1)}px,${(-0.06 * H * p).toFixed(1)}px,0)`;
      bands[1].style.transform = `translate3d(${(-0.18 * W * p).toFixed(1)}px,${(0.04 * H * p).toFixed(1)}px,0)`;
      bands[2].style.transform = `translate3d(${(0.28 * W * p).toFixed(1)}px,${(0.1 * H * p).toFixed(1)}px,0)`;
      pats[0].style.transform = `translate3d(0,${(-0.14 * H * p).toFixed(1)}px,0)`;
      pats[1].style.transform = `translate3d(0,${(-0.26 * H * p).toFixed(1)}px,0)`;
      pats[2].style.transform = `translate3d(0,${(-0.4 * H * p).toFixed(1)}px,0)`;
      dusk.style.opacity = k.toFixed(3);
      s2.style.opacity = t.toFixed(3);
      s2p.style.transform = `translate3d(0,${((p - 0.4) * -60).toFixed(1)}px,0)`;
      // Recouvrement : le héros s'assombrit et recule légèrement sous la section suivante.
      shade.style.opacity = (c * 0.6).toFixed(3);
      inner.style.transform = `translate3d(0,${(-c * 0.06 * H).toFixed(1)}px,0)`;
    };

    const loop = () => {
      cur += (target - cur) * 0.22;
      if (Math.abs(target - cur) < 0.4) cur = target; // en pixels de défilement
      apply(cur);
      raf = cur === target ? 0 : requestAnimationFrame(loop);
    };
    const onScroll = () => {
      target = window.scrollY;
      if (smooth) {
        if (!raf) raf = requestAnimationFrame(loop);
      } else {
        // Tactile : le défilement est déjà fluide (inertie du système).
        // Un lissage en plus créerait un décalage avec la scène collée à l'écran.
        if (!raf) {
          raf = requestAnimationFrame(() => {
            raf = 0;
            cur = target;
            apply(cur);
          });
        }
      }
    };
    // On ne remesure que si la largeur change (rotation, redimensionnement),
    // pas quand la barre d'adresse mobile se replie.
    const onResize = () => {
      if (window.innerWidth !== lastW) {
        measure();
        onScroll();
      }
    };

    measure();
    target = window.scrollY;
    cur = target;
    apply(cur);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      cancelAnimationFrame(raf);
      scene
        .querySelectorAll<HTMLElement>("[data-fx]")
        .forEach((el) => el.removeAttribute("style"));
    };
  }, [tier]);

  return (
    <section
      ref={sceneRef}
      className={`${s.scene} ${s[tier]}`}
      aria-label="Présentation"
    >
      <div className={s.stage} data-fx="stage">
        <div className={s.inner} data-fx="inner">
          <div className={s.dusk} data-fx="dusk" aria-hidden="true" />
          <div className={s.light} aria-hidden="true" />
          <div className={`${s.pl} ${s.p1}`} data-fx="p1" aria-hidden="true" />
          <div className={`${s.pl} ${s.p2}`} data-fx="p2" aria-hidden="true" />
          <div className={`${s.pl} ${s.p3}`} data-fx="p3" aria-hidden="true" />
          <div className={s.obj} aria-hidden="true">
            <div className={s.float}>
              <div className={s.sunw} data-fx="sun">
                <div className={s.sun} />
              </div>
              <div className={s.bw} data-fx="bw1">
                <div className={`${s.band} ${s.b1}`} />
              </div>
              <div className={s.bw} data-fx="bw2">
                <div className={`${s.band} ${s.b2}`} />
              </div>
              <div className={s.bw} data-fx="bw3">
                <div className={`${s.band} ${s.b3}`} />
              </div>
            </div>
          </div>
          <div className={s.vig} aria-hidden="true" />
          <div className={s.grain} aria-hidden="true" />

          <div className={s.copy}>
            <div className={s.wrap}>
              <h1 className={s.h1}>
                <span data-fx="line">Trouvez.</span>
                <span data-fx="line">Engagez.</span>
                <span data-fx="line">Facturez.</span>
              </h1>
              <p className={s.lede} data-fx="fade">
                {"Prestataires, projets et factures au même endroit. Pensé pour l’Afrique francophone."}
              </p>
              <div className={s.cta} data-fx="fade">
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

          <div className={s.s2} data-fx="s2">
            <div className={s.wrap}>
              <p data-fx="s2p">
                {"Un seul compte pour trouver, travailler et être payé."}
              </p>
            </div>
          </div>
        </div>
        <div className={s.shade} data-fx="shade" aria-hidden="true" />
      </div>
    </section>
  );
}
