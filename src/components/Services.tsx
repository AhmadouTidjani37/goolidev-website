import { ArrowRight, Globe, LayoutDashboard, PenTool, Smartphone, Printer } from 'lucide-react';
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
      <section className="relative bg-gradient-to-b from-gray-50 to-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* En-tête de la section */}
          <div className="max-w-3xl mb-10 md:mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-500 mb-3">
              Nos services
            </p>
            <h2 className="text-section font-bold text-gray-900">
              Ce que nous faisons <span className="text-brand-500">pour vous</span>
            </h2>
            <p className="text-gray-600 text-body mt-4">
              Du petit commerce au cyber café, nous fournissons des solutions numériques simples, rapides et adaptées à vos besoins quotidiens.
            </p>
          </div>

          {/* Grille des services */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 items-start">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              // On définit quels index sont mis en avant : 0 (Saisie), 1 (Design) et 3 (Mobile)
              const isFeatured = index === 0 || index === 1 || index === 3;

              return (
                <article
                  key={service.id}
                  className={`group relative flex flex-col p-6 md:p-7 transition-all duration-300 rounded-2xl md:rounded-3xl ${
                    isFeatured
                      ? 'bg-gradient-to-b from-brand-600 to-brand-800 shadow-2xl md:-translate-y-2 border-transparent'
                      : 'bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-0.5'
                  }`}
                >
                  {/* Badge "Le plus demandé" */}
                  {isFeatured && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-[10px] md:text-xs font-bold px-3 md:px-4 py-1 rounded-b-lg tracking-wide uppercase">
                      Le plus demandé
                    </div>
                  )}

                  <span className={`absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg transition-colors ${isFeatured ? 'border-white/30 group-hover:border-white' : 'border-brand-500/30 group-hover:border-brand-500'}`} />
                  <span className={`absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 rounded-br-lg transition-colors ${isFeatured ? 'border-white/30 group-hover:border-white' : 'border-brand-500/30 group-hover:border-brand-500'}`} />
                  
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 mt-2 ${isFeatured ? 'bg-white/20 text-white' : 'bg-brand-500/10 text-brand-500'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h3 className={`text-lg md:text-xl font-bold mb-2 ${isFeatured ? 'text-white' : 'text-gray-900'}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm md:text-[15px] leading-relaxed mb-4 ${isFeatured ? 'text-brand-100' : 'text-gray-600'}`}>
                    {service.description}
                  </p>
                  
                  <ul className={`space-y-1.5 mb-5 text-sm ${isFeatured ? 'text-white' : 'text-gray-700'}`}>
                    {service.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${isFeatured ? 'bg-yellow-400' : 'bg-brand-500'}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {service.techs.map((t) => (
                      <span
                        key={t.name}
                        className={`inline-flex items-center gap-1.5 rounded-full font-medium px-2.5 py-1 text-xs border ${
                          isFeatured 
                            ? 'border-white/20 bg-white/10 text-white' 
                            : 'border-gray-200 bg-white text-gray-700'
                        }`}
                      >
                        {t.icon && (
                          <img
                            src={t.icon}
                            alt=""
                            aria-hidden="true"
                            width={20}
                            height={20}
                            className={`w-4 h-4 object-contain ${isFeatured ? 'brightness-0 invert' : ''}`}
                            loading="lazy"
                          />
                        )}
                        {t.name}
                      </span>
                    ))}
                  </div>
                  
                  <a
                    target={service.cta.external ? '_blank' : undefined}
                    rel={service.cta.external ? 'noopener noreferrer' : undefined}
                    className={`mt-auto inline-flex items-center gap-1.5 text-sm font-semibold ${
                      isFeatured ? 'text-white hover:text-yellow-300' : 'text-brand-500 hover:text-brand-600'
                    }`}
                    href={service.cta.href}
                  >
                    {service.cta.label}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </article>
              );
            })}
          </div>

          {/* Bouton d'action en bas */}
          <div className="mt-12 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5">
            <a
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm md:text-base font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-accent hover:to-brand-500 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto"
              href="#section-contact"
            >
              Demander un devis gratuit
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-sm text-gray-500">
              Un besoin spécifique ? Écrivez-nous sur WhatsApp, on vous répond en quelques minutes.
            </p>
          </div>
          
        </div>
      </section>
    </div>
  );
}