export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  tags: string[];
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  externalUrl: string;
  isRemote: boolean;
  experienceLevel: 'entry' | 'mid' | 'senior';
}

export interface Application {
  id: string;
  jobId: string;
  status: 'pending' | 'applied' | 'shortlisted' | 'interview_scheduled' | 'rejected' | 'offered';
  appliedAt: string;
  updatedAt: string;
  notes?: string;
  companyResponse?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  headline: string;
  skills: string[];
  experiences: Experience[];
  certifications: string[];
  resumeUrl?: string;
  autoApplyEnabled: boolean;
  preferences: UserPreferences;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  description: string;
}

export interface UserPreferences {
  notifications: {
    email: boolean;
    push: boolean;
    applications: boolean;
    interviews: boolean;
    rejections: boolean;
  };
  privacy: {
    profileVisible: boolean;
    salaryVisible: boolean;
  };
  autoApply: {
    enabled: boolean;
    maxPerDay: number;
    minSalary?: number;
    preferredLocations: string[];
  };
}

export interface Notification {
  id: string;
  type: 'application' | 'shortlist' | 'interview' | 'rejection' | 'offer';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  jobId?: string;
  applicationId?: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}