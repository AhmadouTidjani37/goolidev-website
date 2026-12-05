import { Check, MessageCircle, Zap, Printer, FileText, Bot, Video, Megaphone, Sparkles } from 'lucide-react';
import { site } from '../data/site';

export function Offres() {
  const offres = [
    {
      id: 'saisie',
      icon: Printer,
      title: 'Saisie & Bureautique',
      desc: 'Pour vos mémoires, CV et documents administratifs.',
      price: '500',
      unit: 'FCFA / page',
      features: ['Mise en page Word / Excel', 'Impression Noir & Blanc / Couleur', 'Reliure & Plastification'],
      highlight: false,
      cta: 'Commander une saisie',
    },
    {
      id: 'design',
      icon: Zap,
      title: 'Design & Flyers',
      desc: 'Affiches publicitaires et logos pour votre commerce.',
      price: '5 000',
      unit: 'FCFA / visuel',
      features: ['Affiches A4 / A3 (prêt à imprimer)', 'Cartes de visite pro', 'Logo entreprise + 2 modifs'],
      highlight: true,
      cta: 'Demander un design',
    },
    {
      id: 'web',
      icon: FileText,
      title: 'Site Web Vitrine',
      desc: 'Pour que vos clients vous trouvent sur Google.',
      price: '50 000',
      unit: 'FCFA / projet',
      features: ['Site rapide et moderne', 'Nom de domaine (.com)', 'Formulaire & Bouton WhatsApp'],
      highlight: false,
      cta: 'Créer mon site',
    },
    {
      id: 'ia',
      icon: Bot,
      title: 'Intelligence Artificielle',
      desc: 'Intégrez l\'IA dans votre business (ChatGPT, visuels).',
      price: '15 000',
      unit: 'FCFA / intégration',
      features: ['Chatbot pour votre site', 'Génération d\'images IA', 'Automatisation de tâches'],
      highlight: false,
      cta: 'Découvrir l\'IA',
    },
    {
      id: 'video',
      icon: Video,
      title: 'Montage Vidéo',
      desc: 'Pour vos réseaux sociaux ou événements.',
      price: '20 000',
      unit: 'FCFA / vidéo',
      features: ['Format TikTok / Reels', 'Sous-titres & Effets', 'Livraison en 48h'],
      highlight: false,
      cta: 'Commander un montage',
    },
    {
      id: 'pub',
      icon: Megaphone,
      title: 'Publicité Pro',
      desc: 'Gestion de vos campagnes Facebook et Google.',
      price: '10 000',
      unit: 'FCFA / campagne',
      features: ['Ciblage client local', 'Création des visuels', 'Optimisation des résultats'],
      highlight: false,
      cta: 'Lancer ma pub',
    },
  ];

  return (
    <div id="section-offres" className="scroll-target">
      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        
        {/* Grille tech en fond */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          
          {/* En-tête */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-sm font-semibold mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-500 animate-spin-slow" />
              Tarifs transparents
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Nos Offres <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-accent">Premium</span>
            </h2>
            <p className="text-gray-500 text-lg">
              Des prix clairs, sans surprise. Payez uniquement pour ce dont vous avez besoin.
            </p>
          </div>

          {/* Grille des offres */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offres.map((offre, index) => {
              const Icon = offre.icon;
              
              return (
                <div
                  key={offre.id}
                  className={`group relative rounded-[2rem] p-[2px] transition-all duration-500 animate-fade-up ${
                    offre.highlight 
                      ? 'bg-gradient-to-b from-brand-400 to-accent shadow-[0_0_40px_rgba(14,125,194,0.3)] hover:shadow-[0_0_60px_rgba(14,125,194,0.5)]' 
                      : 'bg-gray-200 hover:bg-brand-300'
                  }`}
                  style={{ animationDelay: `${index * 100}ms`, opacity: 0 }}
                >
                  {/* Contenu de la carte */}
                  <div className={`relative h-full bg-white rounded-[calc(2rem-2px)] p-8 flex flex-col ${offre.highlight ? 'bg-gradient-to-b from-white to-blue-50/30' : ''}`}>
                    
                    {/* Badge Populaire */}
                    {offre.highlight && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-1">
                        <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        Le plus demandé
                      </div>
                    )}

                    {/* Icône */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 ${
                      offre.highlight ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' : 'bg-gray-50 text-gray-700 group-hover:bg-brand-50 group-hover:text-brand-500'
                    }`}>
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{offre.title}</h3>
                    <p className="text-gray-500 text-sm mb-6 h-10">{offre.desc}</p>

                    {/* Prix avec pièce animée */}
                    <div className="mb-6 flex items-end gap-2">
                      <span className="text-4xl font-black text-gray-900 tracking-tighter">
                        {offre.price}
                      </span>
                      <span className="text-gray-500 font-medium mb-1 text-sm">{offre.unit}</span>
                      {/* Pièce d'argent animée */}
                      <span className="text-2xl animate-coin-float mb-2" role="img" aria-label="pièce">🪙</span>
                    </div>

                    {/* Liste des features */}
                    <ul className="space-y-3 mb-8 flex-1">
                      {offre.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm text-gray-700 font-medium">
                          <div className="bg-green-100 p-0.5 rounded-full shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-green-600" />
                          </div>
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* Bouton d'action */}
                    <a
                      href={site.whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 font-bold transition-all active:scale-95 ${
                        offre.highlight
                          ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-600'
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      <MessageCircle className="w-5 h-5" />
                      {offre.cta}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Note de bas de page */}
          <p className="text-center text-sm text-gray-400 mt-12 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Les prix peuvent varier selon la complexité. Contactez-nous pour un devis personnalisé.
          </p>

        </div>
      </section>
    </div>
  );
}