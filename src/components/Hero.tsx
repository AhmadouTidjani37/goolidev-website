import { ArrowRight, Monitor, Smartphone } from 'lucide-react';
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
    // On ajoute les classes rounded-t-[30%] pour les coins supérieurs
     <section 
      id="section-accueil" 
      className="scroll-target relative overflow-hidden bg-gray-50 rounded-t-[5%] mt-[10px] pt-24 md:pt-28 lg:pt-32 pb-16 lg:pb-24"
    >
      {/* ... le reste de ton code reste identique ... */}
      
      {/* 1. Fond décoratif (Grille et halos lumineux) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-500/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent/10 blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-center">
          
          {/* — Colonne Texte — */}
          <div className="space-y-8">
            {/* Badge animé */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-xs md:text-sm font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
              </span>
              Agence Digitale · Saisie · Imprimerie · Design
            </div>

            {/* Titre principal (H1) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
              Boostez votre business avec des <br className="hidden lg:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-accent to-brand-600">
                solutions numériques.
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
              Saisie de documents, mise en page, flyers, création de sites web et applications mobiles. 
              <strong className="text-gray-900"> GooliDev</strong> accompagne les cyber cafés, imprimeries et commerces locaux à se digitaliser rapidement.
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                className="group inline-flex items-center justify-center gap-2 text-white bg-gray-900 hover:bg-gray-800 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 px-8 py-4 text-base font-bold"
                href="#section-contact"
              >
                Demander un devis gratuit
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={site.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp/10 text-whatsappDark hover:bg-whatsapp hover:text-white border border-whatsapp/20 transition-all px-8 py-4 text-base font-bold"
              >
                <WhatsAppIcon />
                Discuter sur WhatsApp
              </a>
            </div>

            {/* Preuves sociales (Statistiques) */}
            <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
              <div className="flex -space-x-3">
                {[
                  { src: '/projets/loumotbr-icon.png', alt: 'LoumoTbr' },
                  { src: '/iut3.webp', alt: 'IUT Family' },
                  { src: '/rme.webp', alt: 'Projet GooliDev' },
                  { src: '/pub4.webp', alt: 'Design GooliDev' },
                ].map((c) => (
                  <div key={c.alt} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                    <img src={c.src} alt={c.alt} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-brand-50 flex items-center justify-center text-xs font-bold text-brand-600">
                  +50
                </div>
              </div>
              <div className="text-sm">
                <p className="font-bold text-gray-900">Plus de 50 clients accompagnés</p>
                <p className="text-gray-500 font-medium">Commerces, écoles et entrepreneurs au Cameroun</p>
              </div>
            </div>
          </div>

          {/* — Colonne Visuelle (Mockup animé) — */}
          <div className="relative w-full max-w-lg mx-auto lg:max-w-none perspective-1000">
            
            {/* Lueur derrière le mockup */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-400 to-accent opacity-20 blur-3xl rounded-full scale-90"></div>

            {/* Conteneur des slides avec effet 3D */}
            <div className="relative w-full aspect-[4/3] transform-style-3d rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-700">
              {slides.map((s, i) => (
                <div
                  key={i}
                  className="absolute inset-0 flex items-center justify-center opacity-0 animate-fade-slide"
                  style={{ animationDelay: `${i * 3}s` }}
                >
                  {s.type === 'mobile' ? (
                    // Rendu Téléphone
                    <div className="relative h-[110%] aspect-[9/19] rounded-[2.5rem] overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-[8px] border-gray-900 z-20">
                      <img
                        alt={s.alt}
                        className="object-cover object-top absolute inset-0 w-full h-full"
                        src={s.src}
                        loading={i === 0 ? 'eager' : 'lazy'}
                      />
                      {/* Encoche */}
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-5 bg-black rounded-full z-30" />
                    </div>
                  ) : (
                    // Rendu Ordinateur / Site Web
                    <div className="w-[95%] relative z-10">
                      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-gray-200">
                        {/* Barre de navigateur factice */}
                        <div className="h-6 bg-gray-100 border-b border-gray-200 flex items-center px-3 gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                        </div>
                        <img
                          alt={s.alt}
                          className="object-cover object-top absolute top-6 inset-x-0 w-full h-[calc(100%-24px)]"
                          src={s.src}
                          loading={i === 0 ? 'eager' : 'lazy'}
                        />
                      </div>
                      {/* Pied de l'écran */}
                      <div className="mx-auto h-3 md:h-4 w-[40%] bg-gray-200 rounded-b-xl border-x border-b border-gray-300 shadow-md" />
                    </div>
                  )}
                </div>
              ))}

              {/* Badges flottants décoratifs */}
              <div className="absolute -right-6 top-10 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce z-30" style={{ animationDuration: '3s' }}>
                <div className="bg-blue-50 text-blue-500 p-2 rounded-lg"><Monitor className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Sites Web</p>
                  <p className="text-sm font-bold text-gray-900">Rapide & SEO</p>
                </div>
              </div>

              <div className="absolute -left-6 bottom-10 bg-white p-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce z-30" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <div className="bg-purple-50 text-purple-500 p-2 rounded-lg"><Smartphone className="w-5 h-5" /></div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Applications</p>
                  <p className="text-sm font-bold text-gray-900">iOS & Android</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}