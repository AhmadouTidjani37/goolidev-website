import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'proxiventa',
    category: 'Application mobile Android & iOS',
    location: 'Cameroun · Guinée équatoriale',
    title: 'ProxiVenta',
    description:
      'Petites annonces entre voisins : les annonces sont classées par distance et l’acheteur discute directement avec le vendeur.',
    features: [
      'Annonces géolocalisées et carte des quartiers',
      'Messagerie en temps réel et notifications push',
      'Connexion Google, interface en français, anglais et espagnol',
      'Back-office d’administration et site vitrine',
    ],
    techs: [
      { name: 'Flutter', icon: '/tech/flutter.svg' },
      { name: 'Dart', icon: '/tech/dart.svg' },
      { name: 'Firebase', icon: '/tech/firebase.svg' },
      { name: 'Node.js', icon: '/tech/nodejs.svg' },
      { name: 'Express', icon: '/tech/express.svg' },
      { name: 'MongoDB', icon: '/tech/mongodb.svg' },
      { name: 'Redis', icon: '/tech/redis.svg' },
      { name: 'Socket.io', icon: '/tech/socket.io.svg' },
    ],
    image: '/projets/proxiventa.webp',
  },
  
];