import { useState } from 'react';
import { Download, Pause, Play, RotateCcw } from 'lucide-react';
import { site } from '../data/site';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function MotionDemo() {
  const [paused, setPaused] = useState(true);
  const [resetKey, setResetKey] = useState(0);

  return (
    <div id="section-motion" className="scroll-target">
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-500">
              Motion design
            </p>
            <h2 className="text-section font-bold text-gray-900">
              Des publicités vidéo <span className="text-brand-500">qui arrêtent le défilement</span>
            </h2>
            <p className="text-body mt-4 max-w-xl text-gray-600">
              Nous créons vos pubs animées pour Facebook, Instagram, TikTok et YouTube : un message clair
              en quelques secondes, prêt à être sponsorisé. Voici un exemple, réalisé par notre équipe.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Spots courts de 6 à 30 secondes',
                'Formats 9:16, 1:1 et 16:9, livrés en MP4',
                'En français, en anglais ou en espagnol',
                'Logo animé et vidéo de présentation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-gray-700">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500/10 text-brand-500">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-white transition hover:bg-whatsappDark active:scale-95"
              >
                <WhatsAppIcon />
                Demander une pub vidéo
              </a>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gray-200 px-6 py-3 font-semibold text-gray-800 transition hover:border-brand-500 hover:text-brand-500 active:scale-95"
                href="/communication"
              >
                Voir la communication
              </a>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[300px]">
            <figcaption className="mb-3 text-center text-sm font-semibold text-gray-800">
              Démo de publicité animée réalisée par GooliDev
            </figcaption>
            <div className="rounded-[2.4rem] bg-[#0b1620] p-2.5 shadow-2xl ring-1 ring-black/10">
              <div className="relative overflow-hidden rounded-[1.9rem]">
                <div key={resetKey} className="mad-stage" data-paused={paused} role="img" aria-label="Démo Mangora">
                  {/* … reprendre le même contenu HTML que dans le template original … */}
                  <div className="mad-scene mad-s1">
                    <div className="mad-abs" style={{ left: 0, right: 0, top: '62cqw', textAlign: 'center' }}>
                      <span className="mad-h" style={{ animationName: 'mad-word', display: 'inline-block', fontSize: '30cqw' }}>
                        SOIF
                      </span>
                    </div>
                  </div>
                  {/* Ajoute les autres scènes mad-s2, mad-s3, mad-s4 selon le template */}
                  <div className="mad-ui">
                    <div className="mad-bars">
                      {[1, 2, 3, 4].map((i) => (
                        <span key={i} className="mad-bar">
                          <i style={{ animationName: `mad-p${i}` }} />
                        </span>
                      ))}
                    </div>
                    <div className="mad-head">
                      <span className="mad-av" />
                      <span>
                        Mangora<small>Sponsorisé</small>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-pressed={paused}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                {paused ? 'Lecture' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={() => setResetKey((k) => k + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95"
              >
                <RotateCcw className="h-4 w-4" />
                Rejouer
              </button>
              <a
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 active:scale-95"
                href="/communication/pub-motion-fr.mp4"
                download
              >
                <Download className="h-4 w-4" />
                Télécharger le MP4
              </a>
            </div>
            <p className="mt-3 text-center text-xs leading-relaxed text-gray-500">
              Spot vertical 9:16 de 12 secondes pour TikTok, Reels et Stories. Marque et prix fictifs.
            </p>
          </figure>
        </div>
      </section>
    </div>
  );
}