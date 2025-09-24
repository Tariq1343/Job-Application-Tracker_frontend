import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HistoryTable } from '../components/HistoryTable';
import { useJobStore } from '../store/useJobStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { mockApi } from '../mocks/api';

export const History: React.FC = () => {
  const { jobs, applications, setJobs } = useJobStore();
  const { addToast } = useNotificationStore();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Load jobs if not already loaded
      if (jobs.length === 0) {
        const jobsData = await mockApi.getJobs();
        setJobs(jobsData);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load application history. Please try again.'
      });
    }
  };

  const handleExport = () => {
    // Generate CSV data
    const csvHeaders = ['Job Title', 'Company', 'Location', 'Status', 'Applied Date', 'Updated Date', 'Company Response'];
    const csvRows = applications.map(app => {
      const job = jobs.find(j => j.id === app.jobId);
      return [
        job?.title || 'Unknown Position',
        job?.company || 'Unknown Company',
        job?.location || 'Unknown Location',
        app.status,
        new Date(app.appliedAt).toLocaleDateString(),
        new Date(app.updatedAt).toLocaleDateString(),
        app.companyResponse || ''
      ];
    });

    const csvContent = [csvHeaders, ...csvRows]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');

    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `jobeswipe-applications-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast({
      type: 'success',
      title: 'Export Complete',
      message: 'Your application history has been exported to CSV.'
    });
  };

  return (
    <div className="min-h-screen bg-neutral">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <HistoryTable
            applications={applications}
            jobs={jobs}
            onExport={handleExport}
          />
        </motion.div>
      </div>
    </div>
  );
};