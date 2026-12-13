import type { Project } from '../types';

export const projects: Project[] = [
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