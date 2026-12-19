import { site, socials } from '../data/site';
import { SocialIcon } from './icons/SocialIcons';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Phone, Mail } from 'lucide-react';

export function TopBar() {
  return (
    // bg-[#0B1B3D] est un bleu nuit très profond et élégant
    // backdrop-blur-md ajoute l'effet de flou pro
    <div className="relative z-50 bg-[#0B1B3D]/95 backdrop-blur-md text-gray-200 border-b border-white/10">
      
      {/* Ligne lumineuse animée en haut (Cyan) */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"></div>

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10 text-xs font-medium">
          
          {/* Partie Gauche : Infos de contact */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Badge d'état animé (Cyan sur fond bleu clair) */}
            <div className="hidden md:flex items-center gap-1.5 text-cyan-300 bg-cyan-950/50 px-2.5 py-1 rounded-full border border-cyan-800/50">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Disponible pour vos projets</span>
            </div>

            {/* WhatsApp (Vert pour le logo, texte blanc au survol) */}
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

            {/* Téléphone (Icône cyan) */}
            <a
              href={`tel:${site.whatsapp.replace(/\s/g, '')}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors group"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              <span>{site.whatsapp}</span>
            </a>

            {/* Email (Icône cyan) */}
            <a
              href={`mailto:${site.email}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors group"
            >
              <Mail className="w-3.5 h-3.5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              <span>{site.email}</span>
            </a>
          </div>

          {/* Partie Droite : Réseaux sociaux */}
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden sm:inline text-cyan-200/60 text-[11px] uppercase tracking-wider">
              Suivez-nous
            </span>
            <div className="flex items-center gap-1.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#" // Pas de lien pour l'instant
                  onClick={(e) => e.preventDefault()} // Empêche de remonter en haut de page
                  aria-label={s.label}
                  className="group relative w-7 h-7 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-900/40 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                >
                  {/* Icône sociale qui passe en blanc au survol */}
                  <SocialIcon 
                    icon={s.icon} 
                    className="w-3.5 h-3.5 text-gray-300 group-hover:text-white transition-colors" 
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