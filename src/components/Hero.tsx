import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { site } from '../data/site';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { NeuralField } from './fx/NeuralField';
import { Scramble } from './fx/Scramble';
import { Tilt } from './fx/Tilt';
import { Counter } from './fx/Counter';

const WORDS = ['vos idées.', 'votre site web.', 'votre application.', 'votre marque.', 'vos ambitions.'];

export function Hero() {
  return (
    <section id="section-accueil" className="scroll-target relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 lg:pt-28">
      {/* Fond */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_70%_20%,rgba(14,125,194,0.28),transparent_60%),radial-gradient(50%_50%_at_10%_80%,rgba(56,189,248,0.12),transparent_60%)]" />
        <NeuralField />
        <div className="grid-floor opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        <div>
          <p className="reveal is-in mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
            <span className="live-dot" />
            Disponible · Garoua — Touboro, Cameroun
          </p>

          <h1 className="text-hero font-semibold leading-[0.98] text-white">
            Nous donnons vie à
            <br />
            <span className="text-gradient-anim whitespace-nowrap">
              <Scramble words={WORDS} />
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-body leading-relaxed text-slate-400">
            Sites web, applications mobiles, design graphique et services bureautiques.
            <span className="text-slate-200"> GooliDev</span> conçoit des outils numériques solides pour les commerces,
            écoles et entrepreneurs, du premier échange à la mise en ligne.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#section-contact" className="btn-primary group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 font-semibold text-white">
              Demander un devis gratuit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={site.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 font-semibold text-white"
            >
              <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
              Discuter sur WhatsApp
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-8">
            {[
              { n: 50, s: '+', l: 'clients accompagnés' },
              { n: 7, s: '', l: 'métiers du numérique' },
              { n: 24, s: 'h', l: 'pour un premier devis' },
            ].map((k) => (
              <div key={k.l} className="px-4 first:pl-0">
                <dt className="font-display text-3xl font-semibold text-white md:text-4xl">
                  <Counter to={k.n} suffix={k.s} />
                </dt>
                <dd className="mt-1 text-xs leading-snug text-slate-500">{k.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visuel : dernier projet livré */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-10 -z-10 rounded-full bg-neon/20 blur-[90px]" />
          <Tilt className="animate-float rounded-[28px]">
            <div className="hud scanline relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-800/80 p-3 shadow-[0_40px_120px_-30px_rgba(14,125,194,0.8)]">
              <span className="hud-c hud-tl" /><span className="hud-c hud-tr" /><span className="hud-c hud-bl" /><span className="hud-c hud-br" />
              <div className="mb-3 flex items-center justify-between px-2 pt-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-400">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> En ligne</span>
                <span>loumotbr.com</span>
              </div>
              <img
                src="/projets/loumotbr.webp"
                alt="LoumoTbr, supermarché en ligne de Touboro réalisé par GooliDev"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div className="flex items-end justify-between gap-4 px-2 pb-1 pt-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ion">Dernière réalisation</p>
                  <p className="mt-1 font-display text-xl font-semibold text-white">LoumoTbr — supermarché en ligne</p>
                </div>
                <a
                  href="#section-realisations"
                  aria-label="Voir les réalisations"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-neon hover:bg-neon/10"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </Tilt>

        </div>
      </div>

      <a
        href="#section-services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition hover:text-white md:flex"
      >
        Défiler
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scan_1.8s_linear_infinite] bg-neon" />
        </span>
      </a>
    </section>
  );
}
