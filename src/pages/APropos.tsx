import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal } from '../components/fx/Reveal';
import { Tilt } from '../components/fx/Tilt';
import { trackSpot } from '../components/fx/spotlight';

const pillars = [
  { t: 'Proximité', d: 'Nous comprenons les réalités locales et parlons votre langage.' },
  { t: 'Rapidité', d: 'Vos projets sont livrés dans les délais convenus, sans stress.' },
  { t: 'Accompagnement', d: 'Nous restons disponibles après la mise en ligne de votre projet.' },
];

export function APropos() {
  useEffect(() => {
    document.title = 'À propos de GooliDev | Agence digitale au Cameroun';
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      'GooliDev accompagne les commerces, écoles, cyber cafés et imprimeries du Cameroun dans leur transformation numérique.'
    );
  }, []);

  return (
    <div className="relative overflow-hidden pb-28 pt-36 md:pt-44">
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[800px] rounded-full bg-brand-500/15 blur-[130px]" />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <Link to="/" className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400 transition hover:text-ion">
          <ArrowLeft className="h-4 w-4" /> Accueil
        </Link>

        <Reveal className="max-w-4xl">
          <h1 className="text-hero font-semibold leading-[0.98] text-white">
            À propos de <span className="text-gradient-anim">GooliDev.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-body leading-relaxed text-slate-400">
            Basée dans le Nord du Cameroun, GooliDev est une agence digitale dédiée à la transformation numérique des commerces,
            écoles, cyber cafés et imprimeries.
          </p>
        </Reveal>

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-ion">Notre mission</p>
            <div className="space-y-5 text-body leading-relaxed text-slate-300">
              <p>
                Chaque entreprise, quelle que soit sa taille, mérite des outils numériques professionnels. Nous proposons la saisie, le design,
                la création de sites web et d'applications mobiles à des prix adaptés au marché local.
              </p>
              <p className="text-slate-400">
                Une affiche publicitaire, un site vitrine pour attirer plus de clients ou une application pour gérer votre activité :
                nous mettons notre savoir-faire technique au service de votre croissance.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { t: 'Du design à la mise en ligne', d: 'Toute la chaîne de création, sous un même toit.' },
                { t: 'Web et mobile', d: 'Sites adaptés au téléphone et applications Android et iOS.' },
              ].map((c) => (
                <div key={c.t} className="glass rounded-2xl p-6">
                  <h3 className="font-display text-lg font-semibold text-white">{c.t}</h3>
                  <p className="mt-2 text-sm text-slate-400">{c.d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="relative h-[480px] lg:h-[580px]">
            <Tilt className="absolute right-0 top-0 h-[80%] w-4/5 rounded-3xl">
              <div className="hud h-full overflow-hidden rounded-3xl border border-white/10">
                <span className="hud-c hud-tl" /><span className="hud-c hud-br" />
                <img src="/goolidev_full_stack_portrait.webp" alt="Développeur GooliDev" className="h-full w-full object-cover" />
              </div>
            </Tilt>
            <Tilt className="absolute bottom-0 left-0 h-3/5 w-3/5 rounded-3xl">
              <div className="h-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                <img src="/pub4.webp" alt="Création publicitaire GooliDev" className="h-full w-full object-cover" />
              </div>
            </Tilt>
          </Reveal>
        </div>

        <div className="mt-28">
          <Reveal>
            <h2 className="text-section font-semibold text-white">Pourquoi nous choisir ?</h2>
          </Reveal>
          <div onPointerMove={trackSpot} className="spot-group mt-12 grid gap-4 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.t} delay={i * 100}>
                <div className="spot h-full rounded-3xl p-8">
                  <span className="font-mono text-xs text-ion">0{i + 1}</span>
                  <h3 className="mt-8 font-display text-2xl font-semibold text-white">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Link to="/#section-contact" onClick={() => setTimeout(() => document.getElementById('section-contact')?.scrollIntoView({ behavior: 'smooth' }), 150)} className="btn-primary group inline-flex items-center gap-2 rounded-2xl px-7 py-4 font-semibold text-white">
              Parlons de votre projet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
