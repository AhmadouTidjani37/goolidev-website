import { methodSteps } from '../data/method';
import { site } from '../data/site';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function Method() {
  return (
    <div id="section-methode" className="scroll-target">
      <section className="relative overflow-hidden bg-gray-100 py-10">
        <div className="relative z-10 mx-auto max-w-[1780px] px-4 sm:px-6 lg:px-8 w-full">
          <div className="relative overflow-hidden rounded-3xl shadow-xl bg-gradient-to-b from-gray-200 via-gray-200/40 to-white border border-gray-200/50 p-6 md:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16">
              <div className="flex flex-col justify-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-500 mb-3">
                  Notre méthode
                </p>
                <h2 className="text-section font-bold text-gray-900 mb-5">
                  Comment se passe <span className="text-brand-500">votre projet</span>
                </h2>
                <p className="text-body text-gray-700 mb-8 max-w-lg">
                  Pas de jargon ni de surprise sur la facture. Chaque étape est validée avec vous avant
                  de passer à la suivante.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    className="inline-flex items-center justify-center px-6 py-3 text-sm md:text-base font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:from-accent hover:to-brand-500 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                    href="#section-contact"
                  >
                    Demander un devis
                  </a>
                  <a
                    href={site.whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm md:text-base font-semibold text-gray-800 bg-white border border-gray-200 rounded-xl transition-all hover:border-whatsapp hover:text-whatsappDark hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-whatsapp" />
                    Poser une question
                  </a>
                </div>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                {methodSteps.map((step) => (
                  <li
                    key={step.number}
                    className="relative rounded-2xl bg-white/90 border border-gray-200 p-5 md:p-6 shadow-sm"
                  >
                    <span className="block text-3xl md:text-4xl font-bold text-brand-500/25 mb-3 tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}