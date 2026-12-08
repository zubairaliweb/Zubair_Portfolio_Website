export interface Project {
  id: string;
  title: string;
  category: 'web' | 'data' | 'fullstack';
  categories: ('all' | 'web' | 'react' | 'data' | 'dashboards')[];
  summary: string;
  description: string;
  challenge?: string;
  solution?: string;
  architecture?: string;
  image: string;
  tags: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  metrics?: string;
  demoType: 'doctor-booking' | 'ecommerce' | 'bi-dashboard' | 'sales-analytics';
}

export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
  technologies: string[];
  tools?: string[];
}

export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'data' | 'tools';
  iconType: string;
  proficiencyNote: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  institution: string;
  description: string;
  type: 'education' | 'web' | 'data' | 'project';
  skills: string[];
}
