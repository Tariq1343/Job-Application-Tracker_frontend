import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, Clock, ExternalLink, Check, X } from 'lucide-react';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
  isApplied?: boolean;
  isRejected?: boolean;
  onApply: (jobId: string) => void;
  onReject: (jobId: string) => void;
  onExternalApply: (url: string) => void;
  className?: string;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isApplied,
  isRejected,
  onApply,
  onReject,
  onExternalApply,
  className = ''
}) => {
  const formatPostedDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className={`bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow ${className}`}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
          <p className="text-primary font-medium">{job.company}</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>{formatPostedDate(job.postedAt)}</span>
        </div>
      </div>

      {/* Location and Salary */}
      <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
        <div className="flex items-center space-x-1">
          <MapPin className="w-4 h-4" />
          <span>{job.location}</span>
          {job.isRemote && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
              Remote
            </span>
          )}
        </div>
        <div className="flex items-center space-x-1">
          <DollarSign className="w-4 h-4" />
          <span>{job.salary}</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {job.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{job.description}</p>

      {/* Requirements Preview */}
      {job.requirements.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-1">Key Requirements:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            {job.requirements.slice(0, 2).map((req, index) => (
              <li key={index} className="flex items-start space-x-2">
                <span className="text-primary mt-1">•</span>
                <span>{req}</span>
              </li>
            ))}
            {job.requirements.length > 2 && (
              <li className="text-gray-400 text-xs">
                +{job.requirements.length - 2} more requirements
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button
          onClick={() => onExternalApply(job.externalUrl)}
          className="flex items-center space-x-1 text-sm text-gray-600 hover:text-primary transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span>View Details</span>
        </button>

        <div className="flex items-center space-x-3">
          {isApplied ? (
            <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-3 py-2 rounded-md">
              <Check className="w-4 h-4" />
              <span className="text-sm font-medium">Applied</span>
            </div>
          ) : isRejected ? (
            <div className="flex items-center space-x-1 text-gray-500 bg-gray-50 px-3 py-2 rounded-md">
              <X className="w-4 h-4" />
              <span className="text-sm font-medium">Rejected</span>
            </div>
          ) : (
            <>
              <button
                onClick={() => onReject(job.id)}
                className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Reject</span>
              </button>
              <button
                onClick={() => onApply(job.id)}
                className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-accent rounded-md transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>Apply</span>
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};