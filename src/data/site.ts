import type { NavItem, SocialLink } from '../types';

export const site = {
  name: 'GooliDev',
  tagline: 'Studio web & mobile',
  domain: 'goolidev.com',
  url: 'https://goolidev.com',
  email: 'contact@goolidev.com',
  phoneCM: '+237 694497512',
  whatsapp: '687564676', // à remplacer par le vrai numéro
  whatsappMessage:
    'Bonjour GooliDev, je souhaite parler d’un projet.',
  whatsappUrl(): string {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  logo: '/goolidev_logo.webp',
  ogImage: '/og-image.png',
};

export const navItems: NavItem[] = [
  { label: 'Accueil', href: '#section-accueil' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Réalisations', href: '#section-realisations' },
  { label: 'Communication', href: '/communication' },
  { label: 'L’agence', href: '/agence' },
];

export const socials: SocialLink[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/goolidev', icon: 'facebook' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/goolidev', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://www.instagram.com/goolidev', icon: 'instagram' },
];

export const sectionIds = [
  'section-accueil',
  'section-services',
  'section-methode',
  'section-realisations',
  'section-apropos',
  'section-contact',
] as const;

export const sectionLabels: Record<string, string> = {
  'section-accueil': 'Accueil',
  'section-services': 'Services',
  'section-methode': 'Méthode',
  'section-realisations': 'Réalisations',
  'section-apropos': 'Pourquoi nous',
  'section-contact': 'Contact',
};