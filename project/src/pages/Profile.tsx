import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ProfileForm } from '../components/ProfileForm';
import { useUserStore } from '../store/useUserStore';
import { useNotificationStore } from '../store/useNotificationStore';
import { mockApi } from '../mocks/api';

export const Profile: React.FC = () => {
  const { user, setUser, updateUser, loading, setLoading } = useUserStore();
  const { addToast } = useNotificationStore();
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      setLoading(true);
      const userData = await mockApi.getUser();
      setUser(userData);
    } catch (error) {
      console.error('Failed to load user:', error);
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load profile. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (updates: Partial<typeof user>) => {
    if (!user) return;

    try {
      const updatedUser = await mockApi.updateUser(updates);
      updateUser(updates);
      
      addToast({
        type: 'success',
        title: 'Profile Updated',
        message: 'Your profile has been saved successfully.'
      });
    } catch (error) {
      console.error('Failed to update user:', error);
      addToast({
        type: 'error',
        title: 'Update Failed',
        message: 'Failed to update profile. Please try again.'
      });
    }
  };

  const handleResumeUpload = async (file: File) => {
    try {
      setUploading(true);
      
      // Upload file
      const uploadResponse = await mockApi.uploadResume(file);
      
      if (uploadResponse.success) {
        // Parse resume
        const parsedData = await mockApi.parseResume(file);
        
        // Update user with parsed data and resume URL
        const updates = {
          ...parsedData,
          resumeUrl: uploadResponse.url
        };
        
        await handleUpdateUser(updates);
        
        addToast({
          type: 'success',
          title: 'Resume Uploaded',
          message: 'Your resume has been uploaded and parsed successfully!'
        });
      }
    } catch (error) {
      console.error('Failed to upload resume:', error);
      addToast({
        type: 'error',
        title: 'Upload Failed',
        message: 'Failed to upload resume. Please try again.'
      });
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-neutral flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Failed to load profile. Please refresh the page.</p>
        </div>
      </div>
    );
  }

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
            Your Profile
          </h1>
          <p className="text-gray-600">
            Keep your profile updated to get better job matches
          </p>
        </motion.div>

        {/* Profile Form */}
        <ProfileForm
          user={user}
          onUpdate={handleUpdateUser}
          onResumeUpload={handleResumeUpload}
          uploading={uploading}
        />
      </div>
    </div>
  );
};