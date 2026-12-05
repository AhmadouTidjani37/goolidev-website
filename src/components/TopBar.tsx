import { site, socials } from '../data/site';
import { SocialIcon } from './icons/SocialIcons';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function TopBar() {
  return (
    <div className="relative z-40 bg-gradient-to-r from-brand-600 via-brand-500 to-accent text-white">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-9 text-xs">
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={site.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>{site.phoneCM}</span>
            </a>
            <span className="hidden lg:inline text-white/30">|</span>
            <a
              href={`tel:${site.whatsapp.replace(/\s/g, '')}`}
              className="hidden lg:flex items-center gap-1.5 hover:text-white/80 transition-colors"
            >
              <span>{site.whatsapp}</span>
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <a
              href={`mailto:${site.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-white/80 transition-colors"
            >
              <span>{site.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline text-white/70 text-[11px]">Suivez-nous</span>
            <div className="flex items-center gap-1.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}