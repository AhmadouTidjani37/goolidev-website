/** Bandeau défilant des métiers GooliDev (sans logos de technologies). */
const ROW1 = ['Sites web', 'Applications mobiles', 'E-commerce', 'Design graphique', 'Identité visuelle'];
const ROW2 = ['Montage vidéo', 'Intelligence artificielle', 'Publicité en ligne', 'Saisie & mise en page', 'Impression'];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const all = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden">
      <ul className={`${reverse ? 'animate-marquee-rev' : 'animate-marquee'} items-center`}>
        {all.map((t, i) => (
          <li key={`${t}-${i}`} className="flex items-center whitespace-nowrap">
            <span className={`px-6 font-display text-4xl font-semibold md:px-10 md:text-6xl ${i % 2 ? 'text-outline' : 'text-white/90'}`}>{t}</span>
            <span className="h-2 w-2 rotate-45 bg-neon/70" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TechStack() {
  return (
    <section aria-label="Nos métiers" className="relative space-y-5 overflow-hidden border-y border-white/[0.06] bg-ink-900 py-10 md:py-14">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent md:w-48" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent md:w-48" />
      <Row items={ROW1} />
      <Row items={ROW2} reverse />
    </section>
  );
}
