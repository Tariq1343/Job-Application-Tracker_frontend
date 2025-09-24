import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Clock, 
  Calendar, 
  XCircle, 
  Gift,
  Bell
} from 'lucide-react';
import { Notification } from '../types';

interface NotificationsTimelineProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
}

export const NotificationsTimeline: React.FC<NotificationsTimelineProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead
}) => {
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'application':
        return CheckCircle;
      case 'shortlist':
        return Clock;
      case 'interview':
        return Calendar;
      case 'rejection':
        return XCircle;
      case 'offer':
        return Gift;
      default:
        return Bell;
    }
  };

  const getIconColor = (type: Notification['type']) => {
    switch (type) {
      case 'application':
        return 'text-blue-500 bg-blue-100';
      case 'shortlist':
        return 'text-yellow-500 bg-yellow-100';
      case 'interview':
        return 'text-green-500 bg-green-100';
      case 'rejection':
        return 'text-red-500 bg-red-100';
      case 'offer':
        return 'text-purple-500 bg-purple-100';
      default:
        return 'text-gray-500 bg-gray-100';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffMinutes = Math.ceil(diffTime / (1000 * 60));
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (notifications.length === 0) {
    return (
      <div className="text-center py-12">
        <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications yet</h3>
        <p className="text-gray-600">We'll notify you about application updates and opportunities.</p>
      </div>
    );
  }

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          Notifications
          {unreadCount > 0 && (
            <span className="ml-2 bg-red-500 text-white text-sm px-2 py-1 rounded-full">
              {unreadCount}
            </span>
          )}
        </h2>
        {unreadCount > 0 && (
          <button
            onClick={onMarkAllAsRead}
            className="text-sm text-primary hover:text-accent font-medium"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        {notifications.map((notification, index) => {
          const Icon = getIcon(notification.type);
          const iconColor = getIconColor(notification.type);

          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex items-start space-x-4 p-4 rounded-lg border transition-colors cursor-pointer ${
                notification.read
                  ? 'bg-white border-gray-200'
                  : 'bg-blue-50 border-blue-200'
              }`}
              onClick={() => !notification.read && onMarkAsRead(notification.id)}
            >
              {/* Timeline line */}
              {index < notifications.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>
              )}

              {/* Icon */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm font-medium ${
                    notification.read ? 'text-gray-900' : 'text-gray-900'
                  }`}>
                    {notification.title}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">
                      {formatTimestamp(notification.timestamp)}
                    </span>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                </div>
                <p className={`text-sm mt-1 ${
                  notification.read ? 'text-gray-600' : 'text-gray-700'
                }`}>
                  {notification.message}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};