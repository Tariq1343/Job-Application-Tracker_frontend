import { Job, Application, User, Notification } from '../types';
import { mockJobs, mockUser, mockApplications, mockNotifications } from './data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API responses
export const mockApi = {
  // Jobs
  async getJobs(): Promise<Job[]> {
    await delay(500);
    return mockJobs;
  },

  async getJob(id: string): Promise<Job | null> {
    await delay(300);
    return mockJobs.find(job => job.id === id) || null;
  },

  // Applications
  async createApplication(jobId: string): Promise<{ queued: boolean; applicationId: string }> {
    await delay(800);
    const applicationId = `app-${Date.now()}`;
    
    // Simulate adding to applications store
    const newApplication: Application = {
      id: applicationId,
      jobId,
      status: 'pending',
      appliedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notes: 'Applied through Jobeswipe'
    };
    
    mockApplications.push(newApplication);
    
    // Simulate background processing - update status after delay
    setTimeout(() => {
      const app = mockApplications.find(a => a.id === applicationId);
      if (app) {
        app.status = 'applied';
        app.updatedAt = new Date().toISOString();
      }
    }, 2000);
    
    return { queued: true, applicationId };
  },

  async getApplications(): Promise<Application[]> {
    await delay(400);
    return mockApplications;
  },

  async getApplication(id: string): Promise<Application | null> {
    await delay(300);
    return mockApplications.find(app => app.id === id) || null;
  },

  // User Profile
  async getUser(): Promise<User> {
    await delay(300);
    return mockUser;
  },

  async updateUser(updates: Partial<User>): Promise<User> {
    await delay(500);
    Object.assign(mockUser, updates);
    return mockUser;
  },

  // Resume
  async uploadResume(file: File): Promise<{ url: string; success: boolean }> {
    await delay(1500);
    // Simulate file upload
    const url = `https://storage.example.com/resumes/${file.name}`;
    return { url, success: true };
  },

  async parseResume(file: File): Promise<Partial<User>> {
    await delay(2000);
    // Simulate resume parsing
    return {
      name: 'Amreen Khan',
      email: 'amreen.khan@email.com',
      headline: 'Experienced Full Stack Developer with 4+ years in React and Node.js',
      skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'PostgreSQL', 'MongoDB'],
      experiences: [
        {
          id: 'parsed-exp-1',
          company: 'TechCorp Solutions',
          position: 'Senior Frontend Developer',
          startDate: '2022-03-01',
          description: 'Led frontend development for multiple client projects using React and TypeScript'
        }
      ],
      certifications: ['AWS Certified Developer Associate', 'React Professional Certificate']
    };
  },

  // Notifications
  async getNotifications(): Promise<Notification[]> {
    await delay(400);
    return mockNotifications.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  },

  async markNotificationRead(id: string): Promise<void> {
    await delay(200);
    const notification = mockNotifications.find(n => n.id === id);
    if (notification) {
      notification.read = true;
    }
  },

  async markAllNotificationsRead(): Promise<void> {
    await delay(300);
    mockNotifications.forEach(n => n.read = true);
  }
};

// TODO: Replace with real API calls when backend is ready
// Example real API implementation:
/*
export const realApi = {
  async getJobs(): Promise<Job[]> {
    const response = await fetch(`${import.meta.env.VITE_API_BASE}/jobs`);
    return response.json();
  },
  
  async createApplication(jobId: string): Promise<{ queued: boolean; applicationId: string }> {
    const response = await fetch(`${import.meta.env.VITE_API_BASE}/applications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify({ jobId })
    });
    return response.json();
  }
  // ... other real API methods
};
*/