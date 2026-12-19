import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import { SectionHead } from './fx/SectionHead';
import { Reveal } from './fx/Reveal';
import { trackSpot } from './fx/spotlight';

// Disposition « bento » : les deux premiers services prennent plus de place
const span = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3'];

export function Services() {
  return (
    <section id="section-services" className="scroll-target relative py-24 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHead
          index="01"
          label="Expertises"
          title={<>Un seul partenaire pour <span className="text-gradient">tout votre numérique.</span></>}
          intro="Du document à imprimer à la plateforme en ligne, nous couvrons chaque besoin avec le même niveau d'exigence : rapide, propre et pensé pour vos clients."
        />

        <div onPointerMove={trackSpot} className="spot-group grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 90} className={`${span[i]} ${i === 6 ? 'md:col-span-2' : ''}`}>
              <a href={s.cta.href} className="spot group flex h-full flex-col rounded-3xl p-7 md:p-9">
                <div className="mb-10 flex items-start justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-ion">{String(i + 1).padStart(2, '0')}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-neon group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white md:text-[28px]">{s.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-400">{s.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2 pt-2">
                  {s.features.map((f) => (
                    <li key={f} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-2 pt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 transition-colors group-hover:text-ion">
                  {s.cta.label}
                  <span className="h-px w-6 bg-current transition-all duration-500 group-hover:w-12" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
