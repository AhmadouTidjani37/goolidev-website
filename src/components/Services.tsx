import { ArrowRight, CheckCircle2, Globe, LayoutDashboard, PenTool, Smartphone, Printer, Bot, Video, Megaphone } from 'lucide-react';
import { services } from '../data/services';
import type { Service } from '../types';

// On ajoute les nouvelles icônes ici
const iconMap: Record<Service['icon'], typeof Globe> = {
  globe: Globe,
  layout: LayoutDashboard,
  smartphone: Smartphone,
  pen: PenTool,
  printer: Printer,
  bot: Bot,
  video: Video,
  megaphone: Megaphone,
};

export function Services() {
  return (
    <div id="section-services" className="scroll-target">
      <section className="relative bg-gray-50 py-20 md:py-28 overflow-hidden">
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-100/50 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          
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
              Du cyber café au commerce local, en passant par l'IA et la vidéo, nous avons l'outil digital qu'il vous faut.
            </p>
          </div>

          {/* Grille à 3 colonnes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];

              return (
                <div
                  key={service.id}
                  className="group relative rounded-[2rem] overflow-hidden bg-white border border-gray-200 hover:border-brand-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl animate-fade-up flex flex-col"
                  style={{ animationDelay: `${index * 100}ms`, opacity: 0 }}
                >
                  
                  {/* Bandeau Image */}
                  <div className="relative h-48 w-full overflow-hidden shrink-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                    
                    {/* Icône flottante sur l'image */}
                    <div className="absolute bottom-4 left-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center text-brand-500 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Contenu */}
                  <div className="p-6 md:p-8 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-8 flex-1">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-gray-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>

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