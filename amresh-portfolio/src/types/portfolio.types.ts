export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  github: string;
}

export interface Experience {
  position: string;
  company: string;
  location: string;
  year: string;
  description: string;
  achievements: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  description: string;
}

export interface PortfolioConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  location: string;
  social: SocialLinks;
  about: string;
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
}

export type Section = 'about' | 'experience' | 'skills' | 'projects' | 'education' | 'contact';