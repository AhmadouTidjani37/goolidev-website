import { navItems, site, socials } from '../data/site';
import { SocialIcon } from './icons/SocialIcons';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={site.logo} alt={site.name} className="w-10 h-10 object-contain" />
              <span className="text-lg font-bold text-white">{site.name}</span>
            </div>
            <p className="mt-4 text-sm text-gray-400 max-w-md">
              Studio web &amp; mobile. Sites web, applications Android et iOS et plateformes SaaS sur
              mesure, pour des clients partout dans le monde.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white mb-3">Navigation</p>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a className="text-sm text-gray-400 hover:text-white" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white mb-3">Contact</p>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a className="hover:text-white" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a className="hover:text-white" href={`tel:${site.phoneCM.replace(/\s/g, '')}`}>
                  {site.phoneCM}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <SocialIcon icon={s.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</p>
          <p>
            Fait à Garoua, Touboro
          </p>
        </div>
      </div>
    </footer>
  );
}