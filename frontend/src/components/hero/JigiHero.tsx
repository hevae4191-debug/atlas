"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useSyncExternalStore,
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

function detectTier(): Tier {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "static";
  }

  const nav = navigator as Nav;
  const connection = nav.connection;
  const limited =
    Boolean(connection?.saveData) ||
    /^(slow-2g|2g|3g)$/.test(connection?.effectiveType ?? "") ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2);

  return limited ? "lite" : "full";
}

function subscribe(onChange: () => void) {
  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  const connection = (navigator as Nav).connection;

  motionPreference.addEventListener("change", onChange);
  connection?.addEventListener?.("change", onChange);

  return () => {
    motionPreference.removeEventListener("change", onChange);
    connection?.removeEventListener?.("change", onChange);
  };
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const PROGRESS_VARS = ["--p", "--a", "--b", "--k", "--s"];

export default function JigiHero() {
  // Le contenu est complet côté serveur. Les animations s'activent après hydratation.
  const tier = useSyncExternalStore<Tier>(
    subscribe,
    detectTier,
    () => "static",
  );
  const sceneRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (tier !== "full") return;

    const scene = sceneRef.current;
    if (!scene) return;

    let sceneTop = 0;
    let scrollRange = 1;
    let targetProgress = 0;
    let currentProgress = 0;
    let animationFrame = 0;
    let previousFrameTime = 0;

    const measure = () => {
      sceneTop = scene.getBoundingClientRect().top + window.scrollY;
      scrollRange = Math.max(1, scene.offsetHeight - window.innerHeight);
    };

    const applyProgress = (progress: number) => {
      const style = scene.style;
      style.setProperty("--p", progress.toFixed(4));
      style.setProperty("--a", clamp(progress / 0.32).toFixed(4));
      style.setProperty("--b", clamp((progress - 0.025) / 0.29).toFixed(4));
      style.setProperty("--k", clamp((progress - 0.16) / 0.72).toFixed(4));
      style.setProperty("--s", clamp((progress - 0.43) / 0.22).toFixed(4));
    };

    // Lissage dépendant du temps : même réponse sur écran 60 Hz ou 120 Hz,
    // avec moins de retard que l'interpolation fixe du prototype.
    const animate = (now: number) => {
      const elapsed =
        previousFrameTime === 0 ? 16.67 : Math.min(40, now - previousFrameTime);
      previousFrameTime = now;

      const response = 1 - Math.exp(-elapsed / 42);
      currentProgress += (targetProgress - currentProgress) * response;

      if (Math.abs(targetProgress - currentProgress) < 0.0006) {
        currentProgress = targetProgress;
      }

      applyProgress(currentProgress);

      if (currentProgress === targetProgress) {
        animationFrame = 0;
        previousFrameTime = 0;
      } else {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const onScroll = () => {
      targetProgress = clamp((window.scrollY - sceneTop) / scrollRange);
      if (!animationFrame) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    targetProgress = clamp((window.scrollY - sceneTop) / scrollRange);
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animationFrame);
      PROGRESS_VARS.forEach((variable) => {
        scene.style.removeProperty(variable);
      });
    };
  }, [tier]);

  return (
    <section
      ref={sceneRef}
      className={\`\${s.scene} \${s[tier]}\`}
      aria-label="Présentation de JIGI"
    >
      <div className={s.stage}>
        <div className={s.dusk} aria-hidden="true" />
        <div className={s.light} aria-hidden="true" />
        <div className={\`\${s.pl} \${s.p1}\`} aria-hidden="true" />
        <div className={\`\${s.pl} \${s.p2}\`} aria-hidden="true" />
        <div className={\`\${s.pl} \${s.p3}\`} aria-hidden="true" />

        <div className={s.obj} aria-hidden="true">
          <div className={s.float}>
            <div className={s.sunw}>
              <div className={s.sun} />
            </div>
            <div className={\`\${s.bw} \${s.bw1}\`}>
              <div className={\`\${s.band} \${s.b1}\`} />
            </div>
            <div className={\`\${s.bw} \${s.bw2}\`}>
              <div className={\`\${s.band} \${s.b2}\`} />
            </div>
            <div className={\`\${s.bw} \${s.bw3}\`}>
              <div className={\`\${s.band} \${s.b3}\`} />
            </div>
          </div>
        </div>

        <div className={s.vig} aria-hidden="true" />
        <div className={s.grain} aria-hidden="true" />

        <div className={s.copy}>
          <div className={s.wrap}>
            <h1 className={s.h1}>
              <span>Trouvez.</span>
              <span>Collaborez.</span>
              <span>Créez.</span>
            </h1>

            <p className={\`\${s.lede} \${s.fxb}\`}>
              Découvrez des prestataires et des services numériques pour faire
              avancer vos projets, au Mali et dans l’espace francophone.
            </p>

            <div className={\`\${s.cta} \${s.fxb}\`}>
              <Link href="/freelances" className={\`\${s.btn} \${s.btnP}\`}>
                Explorer les prestataires
              </Link>
              <Link
                href="/inscription?next=/espace-freelance"
                className={\`\${s.btn} \${s.btnS}\`}
              >
                Devenir prestataire
              </Link>
            </div>

            <p className={s.s2b}>
              Un projet mérite le bon savoir-faire.
            </p>
          </div>
        </div>

        <div className={s.s2}>
          <div className={s.wrap}>
            <p>Un projet mérite le bon savoir-faire.</p>
          </div>
        </div>

        <div className={s.fade} aria-hidden="true" />
      </div>
    </section>
  );
}