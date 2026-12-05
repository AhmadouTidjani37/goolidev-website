import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site, navItems } from '../data/site';
import { useStickyNav } from '../hooks/useStickyNav';

export function Navbar() {
  const scrolled = useStickyNav();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out will-change-transform ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between transition-all duration-300 h-16 md:h-20">
          <a className="flex items-center gap-3 group" href="#section-accueil">
            <div className="relative w-9 h-9 md:w-11 md:h-11 transition-transform duration-300 group-hover:scale-110">
              <img
                alt={site.name}
                className="object-contain absolute inset-0 w-full h-full"
                src={site.logo}
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm md:text-base font-bold text-gray-800">
                {site.name}
              </span>
              <span className="text-[11px] md:text-sm font-medium text-brand-500">
                Agence Digitale
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-5 lg:gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                className="text-sm lg:text-base font-medium text-gray-700 hover:text-brand-500 transition-colors relative group"
                href={item.href}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-brand-500 to-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              className="relative overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-accent px-4 lg:px-5 py-2 lg:py-2.5 text-xs lg:text-sm font-medium text-white hover:from-brand-600 hover:to-brand-500 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              href="#section-contact"
            >
              Demander un devis
            </a>
          </nav>

          <button
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            {open ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#section-contact"
              onClick={() => setOpen(false)}
              className="block text-center rounded-full bg-gradient-to-r from-brand-500 to-accent px-4 py-2.5 text-sm font-medium text-white"
            >
              Demander un devis
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}