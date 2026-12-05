import { Mail, MapPin, Phone } from 'lucide-react';
import { site } from '../data/site';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function Contact() {
  return (
    <div id="section-contact" className="scroll-target">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-500 to-accent py-16 md:py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-section font-bold">Un projet en tête ?</h2>
          <p className="text-body mt-4 max-w-2xl mx-auto text-white/90">
            Décrivez-nous votre besoin en quelques lignes. Réponse sous 24h ouvrées, devis clair et sans
            engagement.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={site.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 font-semibold text-white transition hover:bg-whatsappDark active:scale-95"
            >
              <WhatsAppIcon />
              Écrire sur WhatsApp
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand-600 transition hover:bg-gray-100 active:scale-95"
            >
              <Mail className="w-5 h-5" />
              {site.email}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="rounded-2xl bg-white/10 backdrop-blur p-4">
              <MapPin className="w-5 h-5 mb-2" />
              <p className="text-sm font-semibold">Cameroun</p>
              <p className="text-xs text-white/80">{site.phoneCM}</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur p-4">
              <Phone className="w-5 h-5 mb-2" />
              <p className="text-sm font-semibold">WhatsApp</p>
              <p className="text-xs text-white/80">{site.whatsapp}</p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}