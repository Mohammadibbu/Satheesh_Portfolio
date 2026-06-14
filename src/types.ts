export interface ProfileData {
  name: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  github: string;
  role: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  description: string;
  resumeLink: string;
  profileImage: string;
  careerObjective: string;
  aboutText: string;
  quickFacts: QuickFact[];
  statistics: Statistic[];
}

export interface QuickFact {
  icon: string;
  label: string;
  value: string;
}

export interface Statistic {
  value: string;
  label: string;
}

export interface SkillItem {
  name: string;
  icon: string;
  level: string;
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  image: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string;
  responsibilities: string[];
  certificateLink?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  shortForm: string;
  institution: string;
  duration: string;
  cgpa: string;
  description: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  completion: string;
  description: string;
  certificateLink?: string;
}

export interface SiteConfig {
  siteTitle: string;
  metaDescription: string;
  navigation: NavigationItem[];
  theme: {
    primaryColorHex: string;
    secondaryColorHex: string;
    accentColorHex: string;
    gradientText: string;
  };
  footer: {
    message: string;
    copyright: string;
  };
  contactHeading: string;
  contactDescription: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}
