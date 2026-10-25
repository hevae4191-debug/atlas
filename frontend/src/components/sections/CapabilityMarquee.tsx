const capabilities = [
  "Stratégie digitale",
  "Direction artistique",
  "Création graphique",
  "Développement web",
  "Impression",
  "Marketplace créative",
];

function CapabilityItems() {
  return (
    <>
      {capabilities.map((capability) => (
        <li key={capability} className="flex shrink-0 items-center gap-5 px-5 sm:gap-7 sm:px-7">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-2/80 shadow-[0_0_12px_rgba(34,211,238,.45)]" />
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:text-xs sm:tracking-[0.24em]">
            {capability}
          </span>
        </li>
      ))}
    </>
  );
}

export default function CapabilityMarquee() {
  return (
    <section aria-label="Domaines d'expertise" className="relative overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-5 sm:py-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#07070b] to-transparent sm:w-24" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#07070b] to-transparent sm:w-24" />
      <div className="atlas-capability-marquee flex w-max">
        <ul className="flex shrink-0 items-center" aria-label="Domaines d'expertise">
          <CapabilityItems />
        </ul>
        <ul className="flex shrink-0 items-center" aria-hidden="true">
          <CapabilityItems />
        </ul>
      </div>
    </section>
  );
}
