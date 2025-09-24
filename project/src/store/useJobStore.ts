import { create } from 'zustand';
import { Job, Application } from '../types';

interface JobState {
  jobs: Job[];
  applications: Application[];
  rejectedJobIds: Set<string>;
  loading: boolean;
  error: string | null;
  
  // Actions
  setJobs: (jobs: Job[]) => void;
  addApplication: (application: Application) => void;
  updateApplication: (id: string, updates: Partial<Application>) => void;
  rejectJob: (jobId: string) => void;
  undoReject: (jobId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useJobStore = create<JobState>((set, get) => ({
  jobs: [],
  applications: [],
  rejectedJobIds: new Set(),
  loading: false,
  error: null,

  setJobs: (jobs) => set({ jobs }),
  
  addApplication: (application) => 
    set((state) => ({ 
      applications: [...state.applications, application] 
    })),
  
  updateApplication: (id, updates) =>
    set((state) => ({
      applications: state.applications.map((app) =>
        app.id === id ? { ...app, ...updates } : app
      ),
    })),
  
  rejectJob: (jobId) =>
    set((state) => ({
      rejectedJobIds: new Set([...state.rejectedJobIds, jobId]),
    })),
  
  undoReject: (jobId) =>
    set((state) => {
      const newRejected = new Set(state.rejectedJobIds);
      newRejected.delete(jobId);
      return { rejectedJobIds: newRejected };
    }),
  
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));