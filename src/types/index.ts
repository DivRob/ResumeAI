export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
}

export interface Education {
  degree: string;
  school: string;
  year: string;
  gpa?: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}

export interface JobDescription {
  title: string;
  company: string;
  description: string;
  requirements: string[];
}

export interface EnhancementSuggestions {
  keywordSuggestions: string[];
  improvementAreas: string[];
  summaryImprovement?: string;
  skillGaps: string[];
  matchedSkills: string[];
}

export interface AnalysisResult {
  atsScore: number;
  keywords: string[];
  suggestions: EnhancementSuggestions;
  skillGaps: string[];
  matchedSkills: string[];
}