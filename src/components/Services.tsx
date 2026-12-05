import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';

export function Services() {
  return (
    <div id="section-services" className="scroll-target">
      <section className="relative bg-[#0A0A0A] py-20 md:py-32 overflow-hidden">
        
        {/* Lueur de fond */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-500/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          
          {/* En-tête */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold mb-6 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
                Nos expertises
              </div>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Des solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent">concrètes</span> pour votre business.
              </h2>
            </div>
            <p className="text-gray-400 max-w-md text-lg">
              Que vous soyez un cyber café, une imprimerie ou un commerce de quartier, nous avons l'outil digital qu'il vous faut.
            </p>
          </div>

          {/* Grille Bento Animée */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              // Le 2ème service (Design) prend 2 colonnes sur grand écran pour casser la grille
              const isLarge = index === 1;

              return (
                <div
                  key={service.id}
                  className={`group relative rounded-3xl overflow-hidden bg-gray-900 border border-white/10 hover:border-brand-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(14,125,194,0.2)] ${
                    isLarge ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  {/* Image de fond (Zoom au survol) */}
                  <div className="absolute inset-0 z-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700 ease-out"
                      loading="lazy"
                    />
                    {/* Dégradé pour lire le texte */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                  </div>

                  {/* Contenu (Z-10 pour passer au-dessus de l'image) */}
                  <div className="relative z-10 p-8 flex flex-col h-full min-h-[380px]">
                    
                    <div className="mb-auto">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                        {service.description}
                      </p>
                    </div>

                    {/* Liste des features cachée par défaut, apparaît au survol */}
                    <div className="overflow-hidden transition-all duration-500 max-h-0 group-hover:max-h-40 opacity-0 group-hover:opacity-100 mt-4">
                      <ul className="space-y-2 mb-6">
                        {service.features.slice(0, 3).map((f) => (
                          <li key={f} className="flex items-center gap-2 text-sm text-gray-200">
                            <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bouton */}
                    <a
                      href={service.cta.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-white bg-white/10 hover:bg-brand-500 px-5 py-3 rounded-xl backdrop-blur-md transition-all w-fit mt-4"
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