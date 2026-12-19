import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { site, navItems, sectionIds } from '../data/site';
import { useStickyNav } from '../hooks/useStickyNav';
import { useScrollSpy } from '../hooks/useScrollSpy';

export function Navbar() {
  const scrolled = useStickyNav();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const active = useScrollSpy(sectionIds);
  const onHome = location.pathname === '/';

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const scroll = () => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    if (!onHome) { navigate('/'); setTimeout(scroll, 120); } else scroll();
  };

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <nav
            className={`flex items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-500 ${
              scrolled ? 'glass shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'border border-transparent'
            }`}
          >
            <Link to="/" onClick={() => setOpen(false)} className="group flex items-center gap-3 pl-1">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/95 p-1 shadow-[0_0_24px_-4px_rgba(56,189,248,0.7)]">
                <img alt={site.name} src={site.logo} className="h-full w-full object-contain transition-transform duration-500 group-hover:rotate-[-8deg]" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-[17px] font-semibold tracking-tight text-white">{site.name}</span>
                <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.22em] text-ion/80">Studio digital</span>
              </span>
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const isActive = onHome && item.href === `#${active}`;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href)}
                      className={`relative rounded-lg px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                        isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-neon to-transparent transition-transform duration-500 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href="#section-contact"
                onClick={(e) => go(e, '#section-contact')}
                className="btn-primary hidden rounded-xl px-5 py-2.5 text-[13.5px] font-semibold text-white sm:inline-flex"
              >
                Démarrer un projet
              </a>
              <button
                aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
                className="relative z-[60] grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
              >
                <span className={`absolute h-px w-5 bg-white transition-all duration-300 ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
                <span className={`absolute h-px w-5 bg-white transition-all duration-300 ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="tech-grid absolute inset-0 opacity-40" />
        <div className="relative flex flex-1 flex-col justify-center gap-2 px-8">
          {navItems.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => go(e, item.href)}
              className={`flex items-baseline gap-4 border-b border-white/5 py-4 font-display text-3xl font-medium text-white transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
              style={{ transitionDelay: `${80 + i * 60}ms` }}
            >
              <span className="font-mono text-xs text-ion">0{i + 1}</span>
              {item.label}
            </a>
          ))}
          <a
            href="#section-contact"
            onClick={(e) => go(e, '#section-contact')}
            className={`btn-primary mt-8 rounded-2xl px-6 py-4 text-center text-base font-semibold text-white transition-all duration-500 ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: `${80 + navItems.length * 60}ms` }}
          >
            Démarrer un projet
          </a>
        </div>
      </div>
    </>
  );
}
