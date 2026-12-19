import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

/** En-tête de section : repère numéroté, titre et texte d'introduction. */
export function SectionHead({ index, label, title, intro, center = false }: { index: string; label: string; title: ReactNode; intro?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-14 md:mb-20 ${center ? 'mx-auto max-w-3xl text-center' : 'grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end'}`}>
      <Reveal>
        <p className={`mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ion ${center ? 'justify-center' : ''}`}>
          <span className="text-white/40">[{index}]</span>
          <span className="h-px w-10 bg-gradient-to-r from-neon to-transparent" />
          {label}
        </p>
        <h2 className="text-section font-semibold leading-[1.02] text-white">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={120}>
          <p className={`text-body leading-relaxed text-slate-400 ${center ? 'mt-6' : 'md:pb-2'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
