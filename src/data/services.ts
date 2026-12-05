import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'web',
    icon: 'globe',
    title: 'Sites web et e-commerce',
    description:
      'Un site rapide, bien référencé sur Google, qui explique clairement ce que vous vendez et fait venir des demandes.',
    features: [
      'Site vitrine ou boutique',
      'Bouton WhatsApp et formulaires de devis',
      'Référencement Google de base',
      'Refonte d’un site existant',
    ],
    techs: [
      { name: 'Next.js', icon: '/tech/nextjs.svg' },
      { name: 'React', icon: '/tech/react.svg' },
      { name: 'Tailwind CSS', icon: '/tech/tailwindcss.svg' },
      { name: 'Vercel', icon: '/tech/vercel.svg' },
    ],
    cta: { label: 'Exemple : Hamal Farms', href: 'https://hamalfarms.com/', external: true },
  },
  {
    id: 'saas',
    icon: 'layout',
    title: 'Plateformes web et SaaS',
    description:
      'Des outils avec comptes utilisateurs, base de données et espace d’administration, pour gérer votre activité en ligne.',
    features: [
      'Espace client et back-office',
      'API Node.js / Express',
      'Base de données PostgreSQL, MySQL ou MongoDB',
      'Hébergement et mises à jour',
    ],
    techs: [
      { name: 'Next.js', icon: '/tech/nextjs.svg' },
      { name: 'TypeScript', icon: '/tech/typescript.svg' },
      { name: 'Node.js', icon: '/tech/nodejs.svg' },
      { name: 'Express', icon: '/tech/express.svg' },
      { name: 'PostgreSQL', icon: '/tech/postgres.svg' },
      { name: 'MySQL', icon: '/tech/mysql.svg' },
    ],
    cta: { label: 'Exemple : Eslyn', href: 'https://eslyn.net/', external: true },
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Applications mobiles',
    description:
      'Une application Android et iOS, avec géolocalisation, messagerie et notifications si votre projet en a besoin.',
    features: [
      'Android et iOS avec Flutter ou React Native',
      'Connexion Google et notifications',
      'Messagerie en temps réel',
      'Publication sur les stores',
    ],
    techs: [
      { name: 'Flutter', icon: '/tech/flutter.svg' },
      { name: 'React Native', icon: '/tech/react.svg' },
      { name: 'Firebase', icon: '/tech/firebase.svg' },
      { name: 'Node.js', icon: '/tech/nodejs.svg' },
      { name: 'MongoDB', icon: '/tech/mongodb.svg' },
    ],
    cta: { label: 'Exemple : ProxiVenta', href: '#section-realisations' },
  },
  {
    id: 'design',
    icon: 'pen',
    title: 'Identité visuelle, design et motion',
    description:
      'Logo, charte graphique, maquettes et vidéos animées, cohérents avec votre site, votre application et vos réseaux sociaux.',
    features: [
      'Logo et charte graphique',
      'Maquettes UX/UI dans Figma',
      'Motion design : publicités vidéo, logo animé',
      'Visuels et planning réseaux sociaux',
    ],
    techs: [
      { name: 'Figma', icon: '/tech/figma.svg' },
      { name: 'Photoshop', icon: '/tech/photoshop.svg' },
      { name: 'Illustrator', icon: '/tech/illustrator.svg' },
      { name: 'After Effects', icon: '/tech/after-effects.svg' },
      { name: 'Premiere Pro', icon: '/tech/premiere.svg' },
      { name: 'Canva', icon: '' },
    ],
    cta: { label: 'Voir la communication', href: '/communication' },
  },
];