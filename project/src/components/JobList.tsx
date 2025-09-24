import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JobCard } from './JobCard';
import { Job } from '../types';

interface JobListProps {
  jobs: Job[];
  appliedJobIds: Set<string>;
  rejectedJobIds: Set<string>;
  onApply: (jobId: string) => void;
  onReject: (jobId: string) => void;
  onExternalApply: (url: string) => void;
  loading?: boolean;
}

export const JobList: React.FC<JobListProps> = ({
  jobs,
  appliedJobIds,
  rejectedJobIds,
  onApply,
  onReject,
  onExternalApply,
  loading
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 animate-pulse">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-20"></div>
            </div>
            <div className="flex space-x-4 mb-4">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="flex space-x-2 mb-4">
              <div className="h-6 bg-gray-200 rounded-full w-16"></div>
              <div className="h-6 bg-gray-200 rounded-full w-20"></div>
              <div className="h-6 bg-gray-200 rounded-full w-12"></div>
            </div>
            <div className="h-16 bg-gray-200 rounded mb-4"></div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <div className="h-4 bg-gray-200 rounded w-20"></div>
              <div className="flex space-x-3">
                <div className="h-8 bg-gray-200 rounded w-16"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">📋</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs available</h3>
        <p className="text-gray-600">Check back later for new opportunities!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <JobCard
              job={job}
              isApplied={appliedJobIds.has(job.id)}
              isRejected={rejectedJobIds.has(job.id)}
              onApply={onApply}
              onReject={onReject}
              onExternalApply={onExternalApply}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};