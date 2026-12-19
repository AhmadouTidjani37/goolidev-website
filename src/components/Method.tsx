import { useEffect, useRef, useState } from 'react';
import { methodSteps } from '../data/method';
import { SectionHead } from './fx/SectionHead';
import { Reveal } from './fx/Reveal';

export function Method() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  // La ligne se remplit au fil du défilement
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setProgress(Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.3))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="section-methode" className="scroll-target relative overflow-hidden py-24 md:py-36">
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHead
          index="04"
          label="Méthode"
          title={<>Comment se passe <span className="text-gradient">votre projet.</span></>}
          intro="Pas de jargon ni de surprise sur la facture. Chaque étape est validée avec vous avant de passer à la suivante."
        />

        <ol ref={ref} className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Ligne de progression : horizontale sur ordinateur, verticale sur mobile */}
          <span className="absolute left-[15px] top-0 h-full w-px bg-white/10 md:left-0 md:top-[15px] md:h-px md:w-full" />
          <span
            className="absolute left-[15px] top-0 w-px origin-top bg-gradient-to-b from-neon to-brand-500 md:hidden"
            style={{ height: `${progress * 100}%` }}
          />
          <span
            className="absolute left-0 top-[15px] hidden h-px origin-left bg-gradient-to-r from-brand-500 via-neon to-white shadow-[0_0_12px_rgba(56,189,248,0.9)] md:block"
            style={{ width: `${progress * 100}%` }}
          />

          {methodSteps.map((step, i) => {
            const on = progress >= i / methodSteps.length;
            return (
              <Reveal as="li" key={step.number} delay={i * 110} className="relative pl-14 md:pl-0 md:pt-16">
                <span
                  className={`absolute left-0 top-0 grid h-[31px] w-[31px] place-items-center rounded-full border font-mono text-[10px] transition-all duration-500 ${
                    on ? 'border-neon bg-neon text-ink shadow-[0_0_20px_rgba(56,189,248,0.9)]' : 'border-white/20 bg-ink text-slate-400'
                  }`}
                >
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
