import { IconType } from "react-icons";

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubLink?: string;
  demoLink?: string;
  image?: string;
  metrics?: { label: string; value: string }[];
  technicalProof?: string;
  problem?: string;
  solution?: string;
  outcome?: string;
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  previousRoles?: { role: string; period: string }[];
  links?: { label: string; href: string }[];
  note?: string;
  description: string[];
  technologies: string[];
  projectIds?: string[];
}

export interface Blog {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
}

export interface TechProfile {
  icon: IconType;
  slug: string;
  label: string;
  href: string;
  color: string;
}
