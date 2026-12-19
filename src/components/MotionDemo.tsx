import { ArrowRight } from 'lucide-react';
import { site } from '../data/site';
import { SectionHead } from './fx/SectionHead';
import { Reveal } from './fx/Reveal';
import { trackSpot } from './fx/spotlight';

const offres = [
  { id: 'web', title: 'Site web vitrine', desc: 'Pour que vos clients vous trouvent sur Google.', price: '50 000', unit: 'FCFA / projet', features: ['Site rapide et moderne', 'Nom de domaine (.com)', 'Formulaire & bouton WhatsApp'], highlight: true, cta: 'Créer mon site' },
  { id: 'design', title: 'Design & flyers', desc: 'Affiches publicitaires et logos pour votre commerce.', price: '5 000', unit: 'FCFA / visuel', features: ['Affiches A4 / A3 prêtes à imprimer', 'Cartes de visite pro', 'Logo entreprise + 2 modifications'], highlight: false, cta: 'Demander un design' },
  { id: 'saisie', title: 'Saisie & bureautique', desc: 'Pour vos mémoires, CV et documents administratifs.', price: '500', unit: 'FCFA / page', features: ['Mise en page Word / Excel', 'Impression noir & blanc / couleur', 'Reliure & plastification'], highlight: false, cta: 'Commander une saisie' },
  { id: 'ia', title: 'Intelligence artificielle', desc: "Intégrez l'IA dans votre activité.", price: '15 000', unit: 'FCFA / intégration', features: ['Chatbot pour votre site', "Génération d'images", 'Automatisation de tâches'], highlight: false, cta: "Découvrir l'IA" },
  { id: 'video', title: 'Montage vidéo', desc: 'Pour vos réseaux sociaux ou événements.', price: '15 000', unit: 'FCFA / vidéo', features: ['Format TikTok / Reels', 'Sous-titres & effets', 'Livraison en 48 h'], highlight: false, cta: 'Commander un montage' },
  { id: 'pub', title: 'Publicité pro', desc: 'Gestion de vos campagnes Facebook et Google.', price: '12 000', unit: 'FCFA / campagne', features: ['Ciblage client local', 'Création des visuels', 'Suivi des résultats'], highlight: false, cta: 'Lancer ma pub' },
];

export function Offres() {
  return (
    <section id="section-offres" className="scroll-target relative py-24 md:py-36">
      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[700px] rounded-full bg-neon/[0.07] blur-[120px]" />
      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6">
        <SectionHead
          index="03"
          label="Tarifs"
          center
          title={<>Des prix <span className="text-gradient">clairs</span>, sans surprise.</>}
          intro="Vous payez uniquement ce dont vous avez besoin. Le prix final dépend de la complexité : le devis est gratuit et sans engagement."
        />

        <div onPointerMove={trackSpot} className="spot-group grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {offres.map((o, i) => (
            <Reveal key={o.id} delay={(i % 3) * 90}>
              <div className={`spot flex h-full flex-col rounded-3xl p-8 ${o.highlight ? 'conic-border bg-gradient-to-b from-brand-700/30 to-ink-900' : ''}`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">{o.title}</h3>
                  {o.highlight && (
                    <span className="rounded-full border border-neon/40 bg-neon/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ion">
                      Le plus demandé
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-400">{o.desc}</p>

                <div className="my-8 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-y border-white/[0.07] py-6">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500">dès</span>
                  <span className="whitespace-nowrap font-display text-5xl font-semibold tracking-tight text-white">{o.price}</span>
                  <span className="font-mono text-xs text-slate-400">{o.unit}</span>
                </div>

                <ul className="mb-10 flex-1 space-y-3.5">
                  {o.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                      <span className="h-px w-4 bg-neon" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={site.whatsappUrlWith(`Bonjour GooliDev, je suis intéressé par l'offre « ${o.title} ».`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white ${o.highlight ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {o.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
