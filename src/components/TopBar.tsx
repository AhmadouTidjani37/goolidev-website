import { site, socials } from '../data/site';
import { SocialIcon } from './icons/SocialIcons';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Phone, Mail, Sparkles } from 'lucide-react';

export function TopBar() {
  return (
    // bg-black/50 donne le noir à 50% d'opacité
    // backdrop-blur-md ajoute un effet de flou pro
    // border-b border-white/10 ajoute une fine ligne de séparation
    <div className="relative z-50 bg-black/50 backdrop-blur-md text-gray-300 border-b border-white/10">
      
      {/* Ligne lumineuse animée en haut */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-70"></div>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10 text-xs font-medium">
          
          {/* Partie Gauche : Infos de contact */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Badge d'état animé */}
            <div className="hidden md:flex items-center gap-1.5 text-brand-300 bg-brand-500/20 px-2.5 py-1 rounded-full border border-brand-500/30">
              <Sparkles className="w-3 h-3 animate-pulse" />
              <span>Disponible pour vos projets</span>
            </div>

            <a
              href={site.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <div className="bg-green-500/20 text-green-400 p-1 rounded-md group-hover:bg-green-500 group-hover:text-white transition-all">
                <WhatsAppIcon className="w-3 h-3" />
              </div>
              <span>{site.phoneCM || site.whatsapp}</span>
            </a>

            <a
              href={`tel:${site.whatsapp.replace(/\s/g, '')}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors group"
            >
              <Phone className="w-3.5 h-3.5 text-gray-400 group-hover:text-brand-400 transition-colors" />
              <span>{site.whatsapp}</span>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors group"
            >
              <Mail className="w-3.5 h-3.5 text-gray-400 group-hover:text-brand-400 transition-colors" />
              <span>{site.email}</span>
            </a>
          </div>

          {/* Partie Droite : Réseaux sociaux */}
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden sm:inline text-gray-400 text-[11px] uppercase tracking-wider">
              Suivez-nous
            </span>
            <div className="flex items-center gap-1.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#" // Pas de lien pour l'instant
                  onClick={(e) => e.preventDefault()} // Empêche de remonter en haut de page
                  aria-label={s.label}
                  className="group relative w-7 h-7 rounded-lg bg-white/5 border border-white/10 hover:border-brand-400 hover:bg-brand-500/20 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                >
                  <SocialIcon 
                    icon={s.icon} 
                    className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" 
                  />
                </a>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}