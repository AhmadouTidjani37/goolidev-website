import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'loumotbr',
    category: 'Plateforme e-commerce multi-boutiques',
    location: 'Touboro, Cameroun',
    title: 'LoumoTbr',
    description:
      "Le supermarché en ligne de Touboro. Les boutiques de la ville y vendent leurs produits, les habitants commandent depuis leur téléphone et se font livrer chez eux. Un espace pour chaque acteur : client, commerçant, livreur et administrateur.",
    features: [
      'Boutiques, catalogue, panier et commande en ligne',
      'Paiement Orange Money, MTN MoMo ou à la livraison',
      'Suivi de commande en temps réel et livreurs',
      'Messagerie client ↔ boutique et avis',
      'Espace commerçant : produits, commandes, ventes',
      'Application installable (PWA) et version Android Flutter',
    ],
    techs: [
      { name: 'React', icon: '/tech/react.svg' },
      { name: 'TypeScript', icon: '/tech/typescript.svg' },
      { name: 'Tailwind CSS', icon: '/tech/tailwindcss.svg' },
      { name: 'Node.js', icon: '/tech/nodejs.svg' },
      { name: 'PostgreSQL', icon: '/tech/postgres.svg' },
      { name: 'Neon', icon: '/tech/neon.svg' },
      { name: 'Vercel', icon: '/tech/vercel.svg' },
      { name: 'Flutter', icon: '/tech/flutter.svg' },
    ],
    image: '/projets/loumotbr.webp',
    link: 'https://loumotbr.com',
    type: 'web',
  },
  {
    id: 'iut-family',
    category: 'Application mobile éducative',
    location: 'Ngaoundéré, Cameroun',
    title: 'IUT Family',
    description: "Une application éducative pensée pour les étudiants de l'IUT. Elle centralise les emplois du temps, les annonces de la scolarité et permet aux étudiants de partager des ressources pédagogiques.",
    features: [
      'Emplois du temps dynamiques',
      'Partage de cours et annales',
      'Notifications pour les annonces',
      'Profil étudiant personnalisé'
    ],
    techs: [
      { name: 'Flutter', icon: '/tech/flutter.svg' },
      { name: 'Dart', icon: '/tech/dart.svg' },
      { name: 'Firebase', icon: '/tech/firebase.svg' },
      { name: 'Node.js', icon: '/tech/nodejs.svg' },
      { name: 'Express', icon: '/tech/express.svg' },
      { name: 'MongoDB', icon: '/tech/mongodb.svg' },
    ],
    image: '/iut3.webp',
    type: 'mobile', 
  },
  
  
];