import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { NotificationsTimeline } from '../components/NotificationsTimeline';
import { useNotificationStore } from '../store/useNotificationStore';
import { mockApi } from '../mocks/api';
import { mockWebSocket } from '../utils/websocket';

export const Notifications: React.FC = () => {
  const {
    notifications,
    setNotifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    addToast
  } = useNotificationStore();

  useEffect(() => {
    loadNotifications();
    
    // Connect to WebSocket for real-time notifications
    mockWebSocket.connect();
    mockWebSocket.onNotification((notification) => {
      addNotification(notification);
      addToast({
        type: 'info',
        title: 'New Notification',
        message: notification.message,
        duration: 4000
      });
    });

    return () => {
      mockWebSocket.disconnect();
    };
  }, []);

  const loadNotifications = async () => {
    try {
      const notificationsData = await mockApi.getNotifications();
      setNotifications(notificationsData);
    } catch (error) {
      console.error('Failed to load notifications:', error);
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to load notifications. Please try again.'
      });
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await mockApi.markNotificationRead(id);
      markAsRead(id);
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await mockApi.markAllNotificationsRead();
      markAllAsRead();
      addToast({
        type: 'success',
        title: 'All Notifications Read',
        message: 'All notifications have been marked as read.'
      });
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);
      addToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to update notifications. Please try again.'
      });
    }
  };

  return (
    <div className="min-h-screen bg-neutral">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <NotificationsTimeline
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
          />
        </motion.div>
      </div>
    </div>
  );
};