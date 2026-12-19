import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { site } from '../data/site';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Reveal } from './fx/Reveal';

const LINES = [
  { p: '>', t: 'nouveau_projet --client "vous"' },
  { p: '·', t: 'analyse du besoin ........ ok' },
  { p: '·', t: 'devis clair et gratuit ... sous 24 h' },
  { p: '·', t: 'conception & suivi ....... avec vous' },
  { p: '✓', t: 'mise en ligne ............ prêt' },
];

/** Petit terminal qui « tape » les étapes quand il apparaît à l'écran. */
function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [chars, setChars] = useState(0);
  const total = LINES.reduce((n, l) => n + l.t.length, 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setChars(total); return; }
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      id = window.setInterval(() => setChars((c) => { if (c >= total) { clearInterval(id); return c; } return c + 1; }), 28);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(id); };
  }, [total]);

  const starts = LINES.map((_, i) => LINES.slice(0, i).reduce((n, l) => n + l.t.length, 0));
  return (
    <div ref={ref} className="glass overflow-hidden rounded-3xl">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-neon/80" />
        <span className="ml-3 font-mono text-[11px] text-slate-500">goolidev — projet</span>
      </div>
      <div className="min-h-[220px] space-y-2.5 p-6 font-mono text-[13px] leading-relaxed md:text-sm">
        {LINES.map((l, i) => {
          if (i > 0 && chars <= starts[i]) return null;
          const shown = Math.min(l.t.length, Math.max(0, chars - starts[i]));
          const typing = shown < l.t.length;
          return (
            <p key={i} className={i === 0 ? 'text-white' : i === LINES.length - 1 ? 'text-emerald-300' : 'text-slate-400'}>
              <span className="mr-3 text-neon">{l.p}</span>
              {l.t.slice(0, shown)}
              {typing && <span className="caret ml-0.5" />}
            </p>
          );
        })}
        {chars >= total && <p><span className="mr-3 text-neon">&gt;</span><span className="caret" /></p>}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="section-contact" className="scroll-target relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(14,125,194,0.35),transparent)]" />
        <div className="tech-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_65%)]" />
      </div>

      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ion">
            <span className="text-white/40">[05]</span>
            <span className="h-px w-10 bg-gradient-to-r from-neon to-transparent" />
            Contact
          </p>
          <h2 className="text-section font-semibold leading-[1.02] text-white">
            Votre prochain projet <span className="text-gradient-anim">commence ici.</span>
          </h2>
          <p className="mt-6 max-w-xl text-body leading-relaxed text-slate-400">
            Décrivez votre besoin en quelques lignes. Réponse sous 24 h ouvrées, devis clair et sans engagement.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={site.whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 font-semibold text-white">
              <WhatsAppIcon className="h-5 w-5" />
              Écrire sur WhatsApp
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost group inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 font-semibold text-white">
              Envoyer un e-mail
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <dl className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            {[
              { k: 'WhatsApp', v: site.phoneCM, href: site.whatsappUrl() },
              { k: 'E-mail', v: site.email, href: `mailto:${site.email}` },
              { k: 'Site', v: 'www.goolidev.com', href: site.url },
            ].map((c) => (
              <div key={c.k}>
                <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">{c.k}</dt>
                <dd className="mt-1.5 break-all text-sm text-slate-200">
                  <a href={c.href} className="transition-colors hover:text-ion">{c.v}</a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={150}>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}
