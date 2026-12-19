import { navItems, site, socials } from '../data/site';
import { SocialIcon } from './icons/SocialIcons';

export function Footer() {
  const realSocials = socials.filter((s) => s.href && s.href !== '#');
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-900">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white p-1"><img src={site.logo} alt={site.name} className="h-full w-full object-contain" /></span>
              <span className="font-display text-xl font-semibold text-white">{site.name}</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              La technologie au service de vos ambitions. Sites web, applications mobiles, design et bureautique, au Cameroun.
            </p>
          </div>
          <div>
            <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">Navigation</p>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.label}><a className="text-sm text-slate-300 transition-colors hover:text-ion" href={item.href}>{item.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">Contact</p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><a className="transition-colors hover:text-ion" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="transition-colors hover:text-ion" href={`tel:${site.phoneCM.replace(/\s/g, '')}`}>{site.phoneCM}</a></li>
              <li className="text-slate-500">Garoua · Touboro, Cameroun</li>
            </ul>
            {realSocials.length > 0 && (
              <div className="mt-5 flex gap-2">
                {realSocials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-neon hover:text-white">
                    <SocialIcon icon={s.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <p aria-hidden="true" className="text-outline pointer-events-none mt-16 select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter md:text-[17vw]">
          GooliDev
        </p>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] py-6 font-mono text-[11px] text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</p>
          <p>Conçu et développé par GooliDev</p>
        </div>
      </div>
    </footer>
  );
}
