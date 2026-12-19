import { ExternalLink, MapPin } from 'lucide-react';
import { projects } from '../data/projects';

export function Realisations() {
  return (
    <div id="section-realisations" className="scroll-target">
      <section className="relative overflow-hidden bg-gray-100 py-16 md:py-20">
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl mb-10 md:mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-500 mb-3">
              Réalisations
            </p>
            <h2 className="text-section font-bold text-gray-900">
              Des projets <span className="text-brand-500">en ligne</span>, utilisés tous les jours
            </h2>
            <p className="text-gray-600 text-body mt-4">
              Chaque projet est présenté avec ce qu’il fait et les technologies utilisées. Les sites
              sont en ligne : ouvrez-les et testez-les sur votre téléphone.
            </p>
          </div>

          <div className="space-y-6 md:space-y-8">
            {projects.map((p) => (
              <article
                key={p.id}
                className="group relative overflow-hidden rounded-3xl bg-white border border-brand-500/10 shadow-xl p-5 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  
                  {/* Zone Image */}
                  <div className="w-full flex justify-center items-center py-4">
                    {p.type === 'mobile' ? (
                      // CADRE TÉLÉPHONE (Identique au Hero)
                      <div className="relative h-[450px] md:h-[550px] aspect-[9/19] rounded-[2.5rem] overflow-hidden bg-white shadow-2xl border-[8px] border-gray-900 z-20">
                        <img
                          alt={`Aperçu de ${p.title}`}
                          className="object-contain object-top absolute inset-0 w-full h-full bg-gray-50"
                          src={p.image}
                          loading="lazy"
                        />
                        {/* Encoche */}
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-5 bg-black rounded-full z-30" />
                      </div>
                    ) : (
                      // CADRE WEB (Ordinateur)
                      <div className="w-full max-w-lg">
                        <div className="relative w-full aspect-[16/10] rounded-xl md:rounded-2xl overflow-hidden bg-white shadow-xl border-[3px] md:border-4 border-gray-800">
                          <img
                            alt={`Aperçu de ${p.title}`}
                            loading="lazy"
                            decoding="async"
                            className="object-cover object-top absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                            src={p.image}
                          />
                        </div>
                        <div className="mx-auto h-2.5 md:h-3 w-[70%] bg-gradient-to-b from-gray-700 to-gray-900 rounded-b-2xl" />
                      </div>
                    )}
                  </div>

                  {/* Contenu texte */}
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm text-gray-500">
                      <span className="font-semibold uppercase tracking-wider text-brand-500">
                        {p.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {p.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl md:text-4xl font-bold text-gray-900">{p.title}</h3>
                    <p className="mt-3 text-gray-700 text-body">{p.description}</p>
                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 text-sm text-gray-700">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.techs.map((t) => (
                        <span
                          key={t.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white text-gray-700 font-medium px-2.5 py-1 text-xs"
                        >
                          {t.icon && (
                            <img
                              src={t.icon}
                              alt=""
                              aria-hidden="true"
                              width={20}
                              height={20}
                              className="w-4 h-4 object-contain"
                              loading="lazy"
                            />
                          )}
                          {t.name}
                        </span>
                      ))}
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600"
                      >
                        Voir le site en ligne
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}