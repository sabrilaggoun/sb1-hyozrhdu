export interface UserData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    portfolio?: string;
  };
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  achievements: string[];
  certifications: string[];
}

export interface WorkExperience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies?: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  honors?: string;
}

export interface JobRequirements {
  title: string;
  company: string;
  requiredSkills: string[];
  preferredSkills: string[];
  experience: string;
  education: string;
  responsibilities: string[];
  keywords: string[];
}

export interface TailoredCV {
  userData: UserData;
  jobRequirements: JobRequirements;
  tailoredContent: {
    summary: string;
    experience: WorkExperience[];
    skills: string[];
    achievements: string[];
  };
  matchPercentage: number;
  addedKeywords: string[];
}

export enum ProcessingStatus {
  IDLE = 'idle',
  EXTRACTING = 'extracting',
  ANALYZING = 'analyzing',
  TAILORING = 'tailoring',
  COMPLETE = 'complete',
  ERROR = 'error'
}

export interface AppState {
  uploadedFile: File | null;
  extractedData: UserData | null;
  jobDescription: string;
  tailoredCV: TailoredCV | null;
  processingStatus: ProcessingStatus;
}