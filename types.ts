
export interface Skill {
  name: string;
  category: 'Programming' | 'Web' | 'Database' | 'Tools';
  icon?: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface Certification {
  title: string;
  issuer: string;
}
