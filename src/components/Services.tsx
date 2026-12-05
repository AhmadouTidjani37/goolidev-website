import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';

export function Services() {
  return (
    <div id="section-services" className="scroll-target">
      <section className="relative bg-gray-50 py-20 md:py-28 overflow-hidden">
        
        {/* Halo lumineux très subtil en arrière-plan */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-100/50 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          
          {/* En-tête */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-brand-600 text-sm font-semibold mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
                Nos expertises
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Des solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-accent">concrètes</span> pour votre business.
              </h2>
            </div>
            <p className="text-gray-600 max-w-md text-lg">
              Que vous soyez un cyber café, une imprimerie ou un commerce de quartier, nous avons l'outil digital qu'il vous faut.
            </p>
          </div>

          {/* Grille Bento Animée */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              // Le 2ème service (Design) prend 2 colonnes sur grand écran
              const isLarge = index === 1;

              return (
                <div
                  key={service.id}
                  className={`group relative rounded-[2rem] overflow-hidden bg-white border border-gray-200 hover:border-brand-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-fade-up ${
                    isLarge ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                  style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}
                >
                  
                  {/* Zone Image (en haut de la carte) */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    {/* Léger voile dégradé pour la transition */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                  </div>

                  {/* Contenu */}
                  <div className="relative z-10 p-6 md:p-8 flex flex-col h-[calc(100%-12rem)]">
                    
                    <div className="mb-auto">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                        {service.description}
                      </p>
                    </div>

                    {/* Liste des features (visible en permanence sur le thème clair pour la lisibilité) */}
                    <div className="mt-6 mb-8">
                      <ul className="space-y-2">
                        {service.features.slice(0, 3).map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-gray-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bouton */}
                    <a
                      href={service.cta.href}
                      className="inline-flex items-center justify-between gap-2 text-sm font-bold text-gray-900 bg-gray-100 hover:bg-brand-500 hover:text-white px-5 py-3 rounded-xl transition-all w-full mt-auto"
                    >
                      {service.cta.label}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
}