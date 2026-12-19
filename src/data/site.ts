import type { NavItem, SocialLink } from '../types';

export const site = {
  name: 'GooliDev',
  tagline: 'Agence Digitale & Bureautique',
  domain: 'goolidev.com',
  url: 'https://goolidev.com',
  email: 'contact.goolidev@gmail.com',
  
  // Numéro de téléphone (utilisé pour l'affichage)
  phoneCM: '+237 694497512', 
  
  // Numéro WhatsApp (format international sans le + ni les espaces)
  // Assure-toi de mettre ton vrai numéro ici pour que les liens fonctionnent
  whatsapp: '237694497512', 
  
  whatsappMessage: 'Bonjour GooliDev, je souhaite discuter d’un projet (saisie, design, site web...).',
  whatsappUrl(): string {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  whatsappUrlWith(message: string): string {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(message)}`;
  },
  logo: '/goolidev_logo.webp',
  ogImage: '/og-image.png',
};

// Les liens du menu principal
export const navItems: NavItem[] = [
  { label: 'Accueil', href: '#section-accueil' },
  { label: 'Nos Services', href: '#section-services' },
  { label: 'Nos Tarifs', href: '#section-offres' },
  { label: 'Savoir-faire', href: '#section-realisations' },
  { label: 'Qui sommes-nous ?', href: '#section-methode' },
];

// Les réseaux sociaux (laisser vide ou "#" pour l'instant)
export const socials: SocialLink[] = [
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
];

// Liste des sections pour le menu latéral (SideTOC) et le défilement
export const sectionIds = [
  'section-accueil',
  'section-services',
  'section-offres',
  'section-realisations',
  'section-methode',
  'section-contact',
] as const;

// Les noms qui s'affichent dans le menu latéral
export const sectionLabels: Record<string, string> = {
  'section-accueil': 'Accueil',
  'section-services': 'Nos Services',
  'section-offres': 'Nos Tarifs',
  'section-realisations': 'Savoir-faire',
  'section-methode': 'Qui sommes-nous ?',
  'section-contact': 'Contact',
};