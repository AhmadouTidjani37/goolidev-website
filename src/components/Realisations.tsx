import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHead } from './fx/SectionHead';
import { Reveal } from './fx/Reveal';
import { Tilt } from './fx/Tilt';

export function Realisations() {
  return (
    <section id="section-realisations" className="scroll-target relative py-24 md:py-36">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHead
          index="02"
          label="Réalisations"
          title={<>Des projets <span className="text-gradient">en ligne</span>, utilisés chaque jour.</>}
          intro="Chaque projet est présenté avec ce qu'il fait concrètement. Les sites sont en ligne : ouvrez-les et testez-les sur votre téléphone."
        />

        <div className="space-y-24 md:space-y-32">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.id} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={flip ? 'lg:order-2' : ''}>
                  <Tilt max={6} className="rounded-[28px]">
                    <div className="hud relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-800 p-2.5 shadow-[0_40px_100px_-40px_rgba(14,125,194,0.7)]">
                      <span className="hud-c hud-tl" /><span className="hud-c hud-br" />
                      <div className={`overflow-hidden rounded-[20px] ${p.type === 'mobile' ? 'bg-gradient-to-br from-brand-700/40 to-ink' : ''}`}>
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className={`w-full transition-transform duration-[1.2s] ease-out hover:scale-[1.04] ${
                            p.type === 'mobile' ? 'mx-auto aspect-[16/10] object-contain p-3' : 'aspect-[16/10] object-cover'
                          }`}
                        />
                      </div>
                    </div>
                  </Tilt>
                </Reveal>

                <Reveal delay={120} className={flip ? 'lg:order-1' : ''}>
                  <div className="mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
                    <span className="text-white/40">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                    <span className="h-px flex-1 bg-white/10" />
                    <span className="text-ion">{p.location}</span>
                  </div>
                  <p className="text-sm text-slate-400">{p.category}</p>
                  <h3 className="mt-2 font-display text-4xl font-semibold text-white md:text-6xl">{p.title}</h3>
                  <p className="mt-6 text-body leading-relaxed text-slate-400">{p.description}</p>
                  <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {p.features.map((f, k) => (
                      <li key={f} className="flex gap-3 border-t border-white/[0.07] pt-3 text-sm text-slate-300">
                        <span className="font-mono text-[11px] text-ion/70">{String(k + 1).padStart(2, '0')}</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost group mt-10 inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-white"
                    >
                      Voir le site en ligne
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
