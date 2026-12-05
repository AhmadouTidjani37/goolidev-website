import { ArrowRight } from 'lucide-react';
import { site } from '../data/site';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

const slides = [
  { type: 'web',    src: '/rme.webp', alt: 'Projet GooliDev 1' },
  { type: 'web',    src: '/goolidev_full_stack_portrait.webp', alt: 'Projet GooliDev 2' },
  { type: 'mobile', src: '/iut3.webp', alt: 'Projet GooliDev 3' },
  { type: 'web',    src: '/pub4.webp', alt: 'Projet GooliDev 4' },
];

export function Hero() {
  return (
    <section id="section-accueil" className="scroll-target relative overflow-hidden bg-gray-200">
      <div className="relative z-10 mx-auto max-w-[1780px] px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-14 lg:pb-14">
        <div className="relative overflow-hidden rounded-2xl shadow-xl bg-gradient-to-b from-gray-200 via-gray-200/40 to-white border border-gray-200/50">
          <div className="relative z-10 p-5 sm:p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* — Colonne texte — */}
              <div className="space-y-5 md:space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs md:text-sm font-medium text-brand-600 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-whatsapp" />
                 Cyber café · Clients partout à Touboro !
                </p>
                <h1 className="font-bold text-gray-900 text-hero">
                  <span className="block">Votre partenaire digital pour Cyber Café, Saisie et Imprimerie</span>
                  <span className="block bg-gradient-to-r from-accent via-brand-500 to-brand-600 bg-clip-text text-transparent">
                  Création de sites web vitrines, affiches publicitaires et gestion informatique pour les commerces locaux. Simple, rapide et adapté à votre budget.
                  </span>
                </h1>
                <p className="text-gray-700 text-body max-w-xl">
                  Nous concevons, développons et mettons en ligne des outils qui servent votre activité :
                  site vitrine, boutique, plateforme avec comptes clients ou application Android et iOS.
                  Vous échangez directement avec le développeur, du devis à la mise en ligne.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    className="inline-flex items-center justify-center gap-2 text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-accent hover:to-brand-500 rounded-lg transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 px-6 py-3 md:px-7 md:py-3.5 text-sm md:text-base font-semibold"
                    href="#section-contact"
                  >
                    Demander un devis
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={site.whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-whatsapp bg-white px-6 py-3 md:px-7 md:py-3.5 text-sm md:text-base font-semibold text-whatsappDark transition-all hover:bg-whatsapp hover:text-white hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <WhatsAppIcon />
                    Écrire sur WhatsApp
                  </a>
                </div>
              </div>

              {/* — Colonne slides — */}
              <div className="relative w-full max-w-md md:max-w-2xl mx-auto aspect-[16/11]">
                {slides.map((s, i) => (
                  <div
                    key={i}
                    className="absolute inset-0 flex items-center justify-center opacity-0 animate-fade-slide"
                    style={{ animationDelay: `${i * 3}s` }}
                  >
                    {s.type === 'mobile' ? (
                      <div className="relative h-full aspect-[9/19] rounded-[2.2rem] overflow-hidden bg-[#e6eef6] shadow-2xl border-[6px] border-gray-900">
                        <img
                          alt={s.alt}
                          className="object-cover object-top absolute inset-0 w-full h-full"
                          src={s.src}
                          loading={i === 0 ? 'eager' : 'lazy'}
                        />
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 h-4 bg-black rounded-full z-10" />
                      </div>
                    ) : (
                      <div className="w-full">
                        <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#e6eef6] shadow-2xl border-4 border-gray-800">
                          <img
                            alt={s.alt}
                            className="object-cover object-top absolute inset-0 w-full h-full"
                            src={s.src}
                            loading={i === 0 ? 'eager' : 'lazy'}
                          />
                        </div>
                        <div className="mx-auto h-3 md:h-4 w-[70%] bg-gradient-to-b from-gray-700 to-gray-900 rounded-b-2xl shadow-lg" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}