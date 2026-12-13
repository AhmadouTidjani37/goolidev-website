import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Code, Megaphone } from 'lucide-react';
import { Services } from '../components/Services';
import { Offres } from '../components/MotionDemo';

export function ServicesPage() {
  // Mise à jour du titre et de la description pour Google
  useEffect(() => {
    document.title = "Nos Services & Tarifs | GooliDev";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', "Découvrez les services GooliDev : création de sites web, design graphique, intelligence artificielle, montage vidéo et saisie bureautique à Touboro.");
    }
  }, []);

  return (
    <div className="pt-24 pb-10 bg-gray-50/50">
      
      {/* 1. En-tête de la page Services avec les Images */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <Link to="/" className="inline-flex items-center gap-2 text-brand-500 font-semibold mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Retour à l'accueil
        </Link>
        
        <div className="bg-[#0B1B3D] rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          {/* Grille de fond tech */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 md:p-12 lg:p-16 relative z-10">
            
            {/* Texte de présentation */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-cyan-300 text-sm font-semibold backdrop-blur-md">
                <Sparkles className="w-4 h-4 animate-pulse" />
                Nos Compétences
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                Du code au design, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-brand-400">
                  nous créons tout.
                </span>
              </h1>
              <p className="text-gray-300 text-lg max-w-md">
                Que ce soit pour développer une application complexe ou pour concevoir une campagne publicitaire percutante, notre équipe maîtrise les deux univers.
              </p>
              
              <div className="flex gap-4 pt-4">
                <div className="flex items-center gap-2 text-white font-medium bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                  <Code className="w-5 h-5 text-cyan-400" /> Développement
                </div>
                <div className="flex items-center gap-2 text-white font-medium bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                  <Megaphone className="w-5 h-5 text-brand-400" /> Création
                </div>
              </div>
            </div>

            {/* Le duo d'images (Full Stack & Pub) */}
            <div className="relative h-[350px] md:h-[450px] w-full mt-8 lg:mt-0">
              <div className="absolute top-0 right-0 w-3/4 h-[80%] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="/goolidev_full_stack_portrait.webp" alt="Développement Full Stack" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full">Web & Mobile</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-2/3 h-[70%] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <img src="/pub4.webp" alt="Création publicitaire" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full">Design & Pub</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Les composants existants */}
      <div className="bg-white"><Services /></div>
      <div className="bg-white"><Offres /></div>
    </div>
  );
}