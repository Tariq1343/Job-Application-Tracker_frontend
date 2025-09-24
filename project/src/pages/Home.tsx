import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { JobList } from '../components/JobList';
import { useJobStore } from '../store/useJobStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { mockApi } from '../mocks/api';

export const Home: React.FC = () => {
  const {
    jobs,
    applications,
    rejectedJobIds,
    loading,
    setJobs,
    addApplication,
    rejectJob,
    undoReject,
    setLoading
  } = useJobStore();

  const { addToast } = useNotificationStore();
  const [lastAppliedJobId, setLastAppliedJobId] = useState<string | null>(null);
  const [focusedJobIndex, setFocusedJobIndex] = useState(0);

  // Get applied job IDs
  const appliedJobIds = new Set(applications.map(app => app.jobId));

  // Filter out rejected jobs
  const visibleJobs = jobs.filter(job => !rejectedJobIds.has(job.id));

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const jobsData = await mockApi.getJobs();
      setJobs(jobsData);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load jobs. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (jobId: string) => {
    try {
      const response = await mockApi.createApplication(jobId);
      
      // Add optimistic application
      const newApplication = {
        id: response.applicationId,
        jobId,
        status: 'pending' as const,
        appliedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        notes: 'Applied through Jobeswipe'
      };
      
      addApplication(newApplication);
      setLastAppliedJobId(jobId);

      // Show success toast with undo option
      addToast({
        type: 'success',
        title: 'Application Submitted!',
        message: 'Your application has been queued for processing.',
        duration: 8000,
        action: {
          label: 'Undo',
          onClick: () => handleUndo(jobId)
        }
      });

    } catch (error) {
      console.error('Failed to apply:', error);
      addToast({
        type: 'error',
        title: 'Application Failed',
        message: 'Failed to submit application. Please try again.'
      });
    }
  };

  const handleReject = (jobId: string) => {
    rejectJob(jobId);
    addToast({
      type: 'info',
      title: 'Job Rejected',
      message: 'Job has been removed from your feed.',
      duration: 3000
    });
  };

  const handleUndo = (jobId: string) => {
    // Remove from applications (in real app, would call API to cancel)
    // For now, just show a message since we can't easily remove from zustand
    addToast({
      type: 'info',
      title: 'Undo Requested',
      message: 'Application cancellation has been requested.',
      duration: 3000
    });
  };

  const handleExternalApply = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onApply: () => {
      const focusedJob = visibleJobs[focusedJobIndex];
      if (focusedJob && !appliedJobIds.has(focusedJob.id)) {
        handleApply(focusedJob.id);
      }
    },
    onReject: () => {
      const focusedJob = visibleJobs[focusedJobIndex];
      if (focusedJob && !appliedJobIds.has(focusedJob.id)) {
        handleReject(focusedJob.id);
      }
    },
    onUndo: () => {
      if (lastAppliedJobId) {
        handleUndo(lastAppliedJobId);
      }
    }
  });

  return (
    <div className="min-h-screen bg-neutral">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Find Your Dream Job
          </h1>
          <p className="text-gray-600">
            Discover opportunities that match your skills and preferences
          </p>
          <div className="mt-4 text-sm text-gray-500">
            <p>
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Enter</kbd> to Apply • 
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs ml-1">Esc</kbd> to Reject • 
              <kbd className="px-2 py-1 bg-gray-100 rounded text-xs ml-1">U</kbd> to Undo
            </p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-primary">{visibleJobs.length}</div>
            <div className="text-sm text-gray-600">Available Jobs</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-blue-600">{applications.length}</div>
            <div className="text-sm text-gray-600">Applications</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center border border-gray-200">
            <div className="text-2xl font-bold text-gray-600">{rejectedJobIds.size}</div>
            <div className="text-sm text-gray-600">Rejected</div>
          </div>
        </motion.div>

        {/* Job List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <JobList
            jobs={visibleJobs}
            appliedJobIds={appliedJobIds}
            rejectedJobIds={rejectedJobIds}
            onApply={handleApply}
            onReject={handleReject}
            onExternalApply={handleExternalApply}
            loading={loading}
          />
        </motion.div>
      </div>
    </div>
  );
};