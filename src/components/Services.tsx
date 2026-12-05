import { ArrowRight, Globe, LayoutDashboard, PenTool, Smartphone, Printer, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';
import type { Service } from '../types';

const iconMap: Record<Service['icon'], typeof Globe> = {
  globe: Globe,
  layout: LayoutDashboard,
  smartphone: Smartphone,
  pen: PenTool,
  printer: Printer,
};

export function Services() {
  return (
    <div id="section-services" className="scroll-target">
      <section className="relative bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          
          {/* En-tête (Organisation identique, design différent) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-4">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                Nos expertises
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Des solutions pour <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-accent">
                  votre business local.
                </span>
              </h2>
            </div>
            <p className="text-gray-600 max-w-md text-base md:text-lg">
              Que vous teniez un cyber café, une imprimerie ou un petit commerce, nous avons l'outil digital qu'il vous faut pour attirer plus de clients.
            </p>
          </div>

          {/* Bento Grid (Grille asymétrique moderne) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              // On met en avant le 1er (Web) et le 4ème (Mobile) sur de grandes cartes
              const isLarge = index === 0 || index === 3;
              // On met en avant le 2ème (Design) avec la couleur de la marque
              const isBrand = index === 1;

              return (
                <article
                  key={service.id}
                  className={`group relative flex flex-col p-8 rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                    isBrand
                      ? 'bg-brand-500 text-white border-brand-500 shadow-xl shadow-brand-500/20 lg:col-span-1'
                      : isLarge
                      ? 'bg-gray-50 border-gray-100 hover:bg-white hover:shadow-2xl hover:border-brand-100 lg:col-span-1 md:col-span-2 lg:col-span-1'
                      : 'bg-white border-gray-200 hover:border-brand-200 hover:shadow-xl'
                  }`}
                >
                  {/* Effet de lumière au survol */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none"></div>

                  {/* Badge "Le plus demandé" pour le 2ème service */}
                  {isBrand && (
                    <div className="absolute top-6 right-6 bg-yellow-400 text-yellow-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                      Populaire
                    </div>
                  )}

                  {/* Icône */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 ${
                      isBrand ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand-600'
                    }`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Titre et Description */}
                  <h3 className={`text-2xl font-bold mb-3 ${isBrand ? 'text-white' : 'text-gray-900'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-8 ${isBrand ? 'text-brand-50' : 'text-gray-500'}`}>
                    {service.description}
                  </p>

                  {/* Liste des fonctionnalités avec CheckCircle */}
                  <ul className={`space-y-3 mb-8 flex-1 ${isBrand ? 'text-white' : 'text-gray-700'}`}>
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm font-medium">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 ${isBrand ? 'text-white/70' : 'text-brand-500'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Bouton d'action façon "Flèche qui glisse" */}
                  <a
                    target={service.cta.external ? '_blank' : undefined}
                    rel={service.cta.external ? 'noopener noreferrer' : undefined}
                    className={`mt-auto inline-flex items-center gap-2 text-sm font-bold transition-all ${
                      isBrand ? 'text-white hover:text-yellow-300' : 'text-brand-600 hover:text-brand-800'
                    }`}
                    href={service.cta.href}
                  >
                    {service.cta.label}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-2 ${
                      isBrand ? 'bg-white/20' : 'bg-brand-50 group-hover:bg-brand-100'
                    }`}>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </a>
                </article>
              );
            })}
          </div>

          {/* Bandeau CTA en bas (Design totalement différent, style "Local") */}
          <div className="mt-16 bg-gray-900 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            
            <div className="relative z-10 max-w-xl text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Besoin d'autre chose ? Dites-le nous.
              </h3>
              <p className="text-gray-400">
                Maintenance d'ordinateurs, installation de logiciels, création de cartes de vœux... Nous touchons à tout ce qui est numérique.
              </p>
            </div>
            <a
              href="#section-contact"
              className="relative z-10 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 text-sm md:text-base font-bold text-gray-900 transition-all hover:bg-gray-100 hover:scale-105 active:scale-95 shadow-xl"
            >
              Discuter de mon projet
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

        </div>
      </section>
    </div>
  );
}