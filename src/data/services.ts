import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'bureautique',
    icon: 'printer',
    title: 'Saisie, Imprimerie & Cyber',
    description: 'Saisie de mémoires, mise en page, impression, scan et plastification. Un service rapide et soigné pour vos documents.',
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800&auto=format&fit=crop',
    features: [
      'Saisie de thèses et rapports',
      'Mise en page de CV professionnels',
      'Impression, Scan & Photocopie',
      'Reliure et plastification'
    ],
    techs: [
      { name: 'Word', icon: '' },
      { name: 'Excel', icon: '' },
      { name: 'PDF', icon: '' },
    ],
    cta: { label: 'Demander une saisie', href: '#section-contact' },
  },
  {
    id: 'design',
    icon: 'pen',
    title: 'Design Graphique & Flyers',
    description: "Création de logos, affiches publicitaires, cartes de visite prêtes pour l'impression. Faites bonne impression.",
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop',
    features: [
      'Logos & Chartes graphiques',
      'Flyers & Affiches (A4, A3)',
      'Cartes de visite',
      'Retouche photo pro'
    ],
    techs: [
      { name: 'Figma', icon: '/tech/figma.svg' },
      { name: 'Photoshop', icon: '/tech/photoshop.svg' },
      { name: 'Illustrator', icon: '/tech/illustrator.svg' },
    ],
    cta: { label: 'Commander un design', href: '#section-contact' },
  },
  {
    id: 'web',
    icon: 'globe',
    title: 'Sites Web & Vitrines',
    description: 'Un site internet professionnel pour présenter vos services, attirer plus de clients locaux et exister sur Google.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    features: [
      'Site vitrine ou boutique',
      'Bouton WhatsApp direct',
      'Référencement Google local',
      'Nom de domaine & Hébergement'
    ],
    techs: [
      { name: 'Next.js', icon: '/tech/nextjs.svg' },
      { name: 'React', icon: '/tech/react.svg' },
      { name: 'Tailwind', icon: '/tech/tailwindcss.svg' },
    ],
    cta: { label: 'Créer mon site web', href: '#section-contact' },
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Applications Mobiles',
    description: 'Des applications Android et iOS sur mesure pour digitaliser votre activité et gérer vos clients.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
    features: [
      'Android et iOS',
      'Connexion Google',
      'Notifications push',
      'Publication sur les stores'
    ],
    techs: [
      { name: 'Flutter', icon: '/tech/flutter.svg' },
      { name: 'React Native', icon: '/tech/react.svg' },
      { name: 'Firebase', icon: '/tech/firebase.svg' },
    ],
    cta: { label: 'Discuter de mon app', href: '#section-contact' },
  },
];