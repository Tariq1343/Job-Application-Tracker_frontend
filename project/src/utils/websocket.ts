// Mock WebSocket for real-time notifications
// TODO: Replace with real WebSocket connection when backend is ready

import { Notification } from '../types';

type WebSocketEventHandler = (notification: Notification) => void;

class MockWebSocket {
  private handlers: WebSocketEventHandler[] = [];
  private interval: NodeJS.Timeout | null = null;

  connect() {
    console.log('🔌 Mock WebSocket connected');
    
    // Simulate periodic notifications
    this.interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 10 seconds
        this.simulateNotification();
      }
    }, 10000);
  }

  disconnect() {
    console.log('🔌 Mock WebSocket disconnected');
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  onNotification(handler: WebSocketEventHandler) {
    this.handlers.push(handler);
  }

  private simulateNotification() {
    const notifications: Notification[] = [
      {
        id: `notif-${Date.now()}`,
        type: 'application',
        title: 'Application Status Update',
        message: 'Your application status has been updated',
        timestamp: new Date().toISOString(),
        read: false
      },
      {
        id: `notif-${Date.now()}`,
        type: 'shortlist',
        title: 'Great News!',
        message: 'You\'ve been shortlisted for a position',
        timestamp: new Date().toISOString(),
        read: false
      },
      {
        id: `notif-${Date.now()}`,
        type: 'interview',
        title: 'Interview Invitation',
        message: 'You have a new interview invitation',
        timestamp: new Date().toISOString(),
        read: false
      }
    ];

    const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
    this.handlers.forEach(handler => handler(randomNotification));
  }
}

export const mockWebSocket = new MockWebSocket();

// TODO: Real WebSocket implementation
/*
class RealWebSocket {
  private ws: WebSocket | null = null;
  private handlers: WebSocketEventHandler[] = [];

  connect() {
    this.ws = new WebSocket(import.meta.env.VITE_WEBSOCKET_URL);
    
    this.ws.onopen = () => {
      console.log('🔌 WebSocket connected');
    };
    
    this.ws.onmessage = (event) => {
      const notification: Notification = JSON.parse(event.data);
      this.handlers.forEach(handler => handler(notification));
    };
    
    this.ws.onclose = () => {
      console.log('🔌 WebSocket disconnected');
      // Implement reconnection logic
    };
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  onNotification(handler: WebSocketEventHandler) {
    this.handlers.push(handler);
  }
}

export const realWebSocket = new RealWebSocket();
*/