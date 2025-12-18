// CV Data Types
export interface CVContactInfo {
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  github?: string;
}

export interface CVPersonalInfo {
  fullName: string;
  title: string;
  avatar?: string;
  summary?: string;
  contact: CVContactInfo;
}

export interface CVExperience {
  id: string;
  position: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  highlights?: string[];
}

export interface CVEducation {
  id: string;
  degree: string;
  school: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  gpa?: string;
  description?: string;
}

export interface CVSkill {
  id: string;
  name: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
  category?: string;
}

export interface CVProject {
  id: string;
  name: string;
  description?: string;
  technologies?: string[];
  url?: string;
  github?: string;
  startDate?: string;
  endDate?: string;
}

export interface CVCertification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  expiryDate?: string;
  url?: string;
  credentialId?: string;
}

export interface CVLanguage {
  id: string;
  name: string;
  level: "basic" | "conversational" | "fluent" | "native";
}

export interface CVAward {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description?: string;
}

export interface CVReference {
  id: string;
  name: string;
  position: string;
  company: string;
  email?: string;
  phone?: string;
  relationship?: string;
}

export interface CVCustomSection {
  id: string;
  title: string;
  content: string;
}

// Main CV Data Structure
export interface CVData {
  personalInfo: CVPersonalInfo;
  experience: CVExperience[];
  education: CVEducation[];
  skills: CVSkill[];
  projects: CVProject[];
  certifications: CVCertification[];
  languages: CVLanguage[];
  awards: CVAward[];
  references: CVReference[];
  customSections: CVCustomSection[];
}

// Template Config
export interface CVTemplateConfig {
  layout: "one-column" | "two-column" | "modern" | "classic";
  primaryColor?: string;
  accentColor?: string;
  fontFamily?: string;
  fontSize?: "small" | "medium" | "large";
  showPhoto?: boolean;
  sectionOrder?: string[];
}

// Default empty CV data
export const defaultCVData: CVData = {
  personalInfo: {
    fullName: "",
    title: "",
    summary: "",
    contact: {},
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  awards: [],
  references: [],
  customSections: [],
};

// Helper to generate unique IDs
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

