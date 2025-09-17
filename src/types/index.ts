export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  school: string;
  degree: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string;
  githubLink?: string;
  liveLink?: string;
}

export interface Photo {
  id: string;
  src: string;
  title: string;
  category: 'all' | 'fam' | 'work' | 'college';
  description: string;
}

export interface Skill {
  category: string;
  items: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
}
