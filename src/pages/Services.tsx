import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Services } from '../components/Services';
import { Offres } from '../components/MotionDemo';
import { NeuralField } from '../components/fx/NeuralField';
import { Tilt } from '../components/fx/Tilt';

export function ServicesPage() {
  useEffect(() => {
    document.title = 'GooliDev - Nos services et tarifs';
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      'Les services GooliDev : création de sites web, applications mobiles, design graphique, intelligence artificielle, montage vidéo et saisie bureautique.'
    );
  }, []);

  return (
    <div>
      <section className="relative isolate overflow-hidden pb-16 pt-36 md:pt-44">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_10%,rgba(14,125,194,0.3),transparent_60%)]" />
          <NeuralField />
        </div>
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <Link to="/" className="mb-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-400 transition hover:text-ion">
              <ArrowLeft className="h-4 w-4" /> Accueil
            </Link>
            <h1 className="text-hero font-semibold leading-[0.98] text-white">
              Du code au design,
              <br />
              <span className="text-gradient-anim">nous créons tout.</span>
            </h1>
            <p className="mt-8 max-w-lg text-body leading-relaxed text-slate-400">
              Développer une application complète ou concevoir une campagne publicitaire percutante : notre équipe maîtrise les deux univers.
            </p>
          </div>
          <div className="relative h-[380px] md:h-[460px]">
            <Tilt className="absolute right-0 top-0 h-[78%] w-3/4 rounded-3xl">
              <div className="hud h-full overflow-hidden rounded-3xl border border-white/10">
                <span className="hud-c hud-tl" /><span className="hud-c hud-br" />
                <img src="/goolidev_full_stack_portrait.webp" alt="Développement web et mobile" className="h-full w-full object-cover" />
                <span className="glass absolute bottom-4 left-4 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">Web & mobile</span>
              </div>
            </Tilt>
            <Tilt className="absolute bottom-0 left-0 h-[62%] w-3/5 rounded-3xl">
              <div className="h-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
                <img src="/pub4.webp" alt="Création publicitaire" className="h-full w-full object-cover" />
                <span className="glass absolute bottom-4 left-4 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">Design & pub</span>
              </div>
            </Tilt>
          </div>
        </div>
      </section>
      <Services />
      <Offres />
    </div>
  );
}
