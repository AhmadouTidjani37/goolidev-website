export interface Tech {
  name: string;
  icon: string;
}

export interface Service {
  id: string;
  icon: 'globe' | 'layout' | 'smartphone' | 'pen' | 'printer' | 'bot' | 'video' | 'megaphone';
  title: string;
  description: string;
  image: string;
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
  type?: string; // <-- C'est la ligne qui manquait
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