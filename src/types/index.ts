export interface Tech {
  name: string;
  icon: string;
}

export interface Service {
  id: string;
  icon: 'globe' | 'layout' | 'smartphone' | 'pen' | 'printer';
  title: string;
  description: string;
  image: string; // <-- C'est la ligne qui manquait
  features: string[];
  techs: Tech[];
  cta: { label: string; href: string; external?: boolean };
}

export interface Project {
  id: string;
  category: string;
  location: string;
  title: string;
  description: string;
  features: string[];
  techs: Tech[];
  image: string;
  link?: string;
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'facebook' | 'linkedin' | 'instagram';
}