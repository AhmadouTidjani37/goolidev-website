import { Check, MessageCircle, Zap, Printer, FileText } from 'lucide-react';
import { site } from '../data/site';

export function MotionDemo() {
  return (
    <div id="section-offres" className="scroll-target">
      <section className="relative overflow-hidden bg-gray-50 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
          
          {/* En-tête de la section */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-500">
              Tarifs & Offres
            </p>
            <h2 className="text-section font-bold text-gray-900">
              Des prix clairs pour <span className="text-brand-500">vos besoins</span>
            </h2>
            <p className="text-body mt-4 text-gray-600">
              Pas de surprise. Voici nos tarifs de base pour les services les plus demandés. 
              Contactez-nous pour un devis exact selon votre projet.
            </p>
          </div>

          {/* Grille des offres */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Offre 1 : Saisie */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 relative group flex flex-col">
              <div className="w-14 h-14 bg-blue-50 text-brand-500 rounded-2xl flex items-center justify-center mb-6">
                <Printer className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Saisie & Bureautique</h3>
              <p className="text-gray-500 text-sm mb-6">Pour vos mémoires, CV et documents administratifs.</p>
              
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-gray-900">500</span>
                <span className="text-gray-500 font-medium"> FCFA / page</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  Mise en page Word / Excel
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  Impression Noir & Blanc / Couleur
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  Reliure & Plastification
                </li>
              </ul>
              
              <a
                href={site.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 font-semibold text-gray-800 transition hover:bg-gray-200 active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                Commander une saisie
              </a>
            </div>

            {/* Offre 2 : Design (Mise en avant) */}
            <div className="bg-gradient-to-b from-brand-600 to-brand-800 rounded-3xl p-8 shadow-2xl relative transform md:-translate-y-4 flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-4 py-1 rounded-b-lg tracking-wide uppercase">
                Le plus demandé
              </div>
              
              <div className="w-14 h-14 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Design & Flyers</h3>
              <p className="text-brand-100 text-sm mb-6">Affiches publicitaires et logos pour votre commerce.</p>
              
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-white">5 000</span>
                <span className="text-brand-100 font-medium"> FCFA / visuel</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-white">
                  <Check className="w-5 h-5 text-yellow-400 shrink-0" />
                  Affiches A4 / A3 (prêt à imprimer)
                </li>
                <li className="flex items-center gap-3 text-sm text-white">
                  <Check className="w-5 h-5 text-yellow-400 shrink-0" />
                  Cartes de visite pro
                </li>
                <li className="flex items-center gap-3 text-sm text-white">
                  <Check className="w-5 h-5 text-yellow-400 shrink-0" />
                  Logo pour votre entreprise
                </li>
                <li className="flex items-center gap-3 text-sm text-white">
                  <Check className="w-5 h-5 text-yellow-400 shrink-0" />
                  2 modifications gratuites
                </li>
              </ul>
              
              <a
                href={site.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-brand-600 transition hover:bg-gray-50 active:scale-95 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Demander un design
              </a>
            </div>

            {/* Offre 3 : Web */}
            <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 relative group flex flex-col">
              <div className="w-14 h-14 bg-blue-50 text-brand-500 rounded-2xl flex items-center justify-center mb-6">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Site Web Vitrine</h3>
              <p className="text-gray-500 text-sm mb-6">Pour que vos clients vous trouvent sur Google.</p>
              
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-gray-900">À partir de 50k</span>
                <span className="text-gray-500 font-medium"> FCFA</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  Site rapide et moderne
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  Nom de domaine (.com)
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-700">
                  <Check className="w-5 h-5 text-green-500 shrink-0" />
                  Formulaire & Bouton WhatsApp
                </li>
              </ul>
              
              <a
                href={site.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 font-semibold text-gray-800 transition hover:bg-gray-200 active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                Créer mon site
              </a>
            </div>

          </div>

          {/* Note en bas */}
          <p className="text-center text-sm text-gray-500 mt-10">
            * Les prix peuvent varier selon la complexité du projet. Contactez-nous pour un devis personnalisé.
          </p>

        </div>
      </section>
    </div>
  );
}