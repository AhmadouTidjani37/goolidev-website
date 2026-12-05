import { techStack } from '../data/techs';

export function TechStack() {
  // On duplique le tableau pour créer un effet de boucle infinie sans coupure
  const duplicatedTechs = [...techStack, ...techStack];

  return (
    <section
      aria-labelledby="stack-title"
      className="relative bg-white border-y border-gray-100 py-10 md:py-14 overflow-hidden"
    >
      <div className="mx-auto max-w-[1780px] px-4 sm:px-6 lg:px-8 mb-8">
        <p id="stack-title" className="text-center text-xs md:text-sm font-semibold uppercase tracking-widest text-brand-500">
          Les outils et technologies que nous maîtrisons
        </p>
        <h2 className="text-center text-2xl font-bold text-gray-900 mt-2">
          Des solutions digitales et bureautiques complètes
        </h2>
      </div>

      {/* Conteneur du carrousel avec effet de fondu sur les côtés */}
      <div className="relative w-full max-w-[1400px] mx-auto">
        {/* Dégradés de fondu (gauche et droite) */}
        <div className="absolute top-0 left-0 w-24 md:w-40 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-24 md:w-40 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        {/* Piste de défilement */}
        <div className="overflow-hidden py-2">
          <ul className="animate-marquee gap-4 md:gap-6 items-center">
            {duplicatedTechs.map((t, index) => (
              <li
                key={`${t.name}-${index}`}
                className="flex items-center gap-3 px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300 group cursor-default"
              >
                <div className="w-8 h-8 flex items-center justify-center bg-white rounded-lg p-1.5 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {t.icon ? (
                    <img
                      src={t.icon}
                      alt={t.name}
                      width={24}
                      height={24}
                      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                      loading="lazy"
                    />
                  ) : (
                    // Fallback si pas d'icône (ex: Word, Excel, PDF)
                    <span className="text-[10px] font-bold text-brand-500 bg-brand-50 w-full h-full flex items-center justify-center rounded-md">
                      {t.name.substring(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-sm md:text-base font-semibold text-gray-700 group-hover:text-brand-600 transition-colors whitespace-nowrap">
                  {t.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}