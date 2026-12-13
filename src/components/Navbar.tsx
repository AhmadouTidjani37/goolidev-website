import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, Home, Briefcase, Tag, Image as ImageIcon, Users } from 'lucide-react';
import { site, navItems } from '../data/site';
import { useStickyNav } from '../hooks/useStickyNav';

export function Navbar() {
  const scrolled = useStickyNav();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false); // Ferme le menu mobile si ouvert
    
    if (href.startsWith('#')) {
      e.preventDefault();
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const getIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case 'accueil': return <Home className="w-4 h-4" />;
      case 'nos services': return <Briefcase className="w-4 h-4" />;
      case 'nos tarifs': return <Tag className="w-4 h-4" />;
      case 'savoir-faire': return <ImageIcon className="w-4 h-4" />;
      case 'qui sommes-nous ?': return <Users className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <>
      <div className={`sticky top-0 z-50 w-full transition-all duration-500 ${scrolled ? 'pt-2' : 'pt-4'}`}>
        <div className="mx-auto max-w-[1350px] px-4 sm:px-6">
          <nav
            className={`relative flex items-center justify-between rounded-full px-4 py-2 transition-all duration-500 ${
              scrolled
                ? 'bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]'
                : 'bg-white border border-transparent shadow-sm'
            }`}
          >
            {/* Logo */}
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 group pl-2 shrink-0">
              <div className="relative w-8 h-8 transition-transform duration-500 group-hover:rotate-[15deg]">
                <img alt={site.name} className="object-contain absolute inset-0 w-full h-full" src={site.logo} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-sm font-extrabold text-gray-900 tracking-tight">{site.name}</span>
                <span className="text-[9px] font-bold text-brand-500 uppercase tracking-widest mt-0.5">Agence Digitale</span>
              </div>
            </Link>

            {/* Menu Desktop */}
            <div className="hidden lg:flex items-center gap-1 bg-gray-50/50 p-1 rounded-full border border-gray-100 mx-4">
              {navItems.map((item) => {
                const isAnchor = item.href.startsWith('#');
                const isActive = location.pathname === item.href;
                
                const linkClasses = `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] xl:text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  isActive 
                    ? 'bg-white text-brand-600 shadow-sm' 
                    : 'text-gray-600 hover:text-brand-600 hover:bg-white hover:shadow-sm'
                }`;

                // Utilisation d'une condition claire pour éviter les erreurs TypeScript
                return isAnchor ? (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={linkClasses}
                  >
                    <span className="hidden xl:block">{getIcon(item.label)}</span>
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={linkClasses}
                  >
                    <span className="hidden xl:block">{getIcon(item.label)}</span>
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Bouton Devis */}
            <div className="hidden lg:flex items-center gap-3 pr-1 shrink-0">
              <a
                href="#section-contact"
                onClick={(e) => handleNavClick(e, '#section-contact')}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gray-900 px-5 py-2 text-[13px] xl:text-sm font-bold text-white transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-brand-500 to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <span className="relative z-10 flex items-center gap-2">
                  Devis gratuit
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </div>

            {/* Bouton Mobile */}
            <button
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative z-[60] p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors shrink-0"
            >
              {open ? <X className="w-5 h-5 text-gray-900" /> : <Menu className="w-5 h-5 text-gray-900" />}
            </button>
          </nav>
        </div>
      </div>

      {/* Menu Mobile */}
      <div
        className={`fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl transition-all duration-500 lg:hidden flex flex-col justify-center items-center ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-6 w-full max-w-sm px-6">
          {navItems.map((item, i) => {
            const isAnchor = item.href.startsWith('#');

            // Même logique pour le menu mobile
            return isAnchor ? (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`flex items-center gap-4 text-xl font-bold text-gray-800 hover:text-brand-500 transition-all duration-500 w-full justify-center ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {getIcon(item.label)}
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 text-xl font-bold text-gray-800 hover:text-brand-500 transition-all duration-500 w-full justify-center ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {getIcon(item.label)}
                {item.label}
              </Link>
            );
          })}
          <a
            href="#section-contact"
            onClick={(e) => handleNavClick(e, '#section-contact')}
            className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-accent px-6 py-3 text-base font-bold text-white shadow-xl shadow-brand-500/30 transition-all duration-500 ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: `${navItems.length * 50}ms` }}
          >
            Devis gratuit
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </>
  );
}