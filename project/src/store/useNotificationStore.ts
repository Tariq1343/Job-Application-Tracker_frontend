import { create } from 'zustand';
import { Notification, Toast } from '../types';

interface NotificationState {
  notifications: Notification[];
  toasts: Toast[];
  unreadCount: number;
  
  // Actions
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  updateUnreadCount: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  toasts: [],
  unreadCount: 0,

  setNotifications: (notifications) => {
    set({ notifications });
    get().updateUnreadCount();
  },
  
  addNotification: (notification) => {
    set((state) => ({ 
      notifications: [notification, ...state.notifications] 
    }));
    get().updateUnreadCount();
  },
  
  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      ),
    }));
    get().updateUnreadCount();
  },
  
  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((notif) => ({ ...notif, read: true })),
    }));
    get().updateUnreadCount();
  },
  
  addToast: (toast) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast = { ...toast, id };
    set((state) => ({ toasts: [...state.toasts, newToast] }));
    
    // Auto remove toast after duration
    if (toast.duration !== 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, toast.duration || 5000);
    }
  },
  
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    })),
  
  updateUnreadCount: () => {
    const unreadCount = get().notifications.filter((n) => !n.read).length;
    set({ unreadCount });
  },
}));