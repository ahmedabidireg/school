"use client";

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
}

const NotificationManager = () => {
  const { user } = useUser();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const list = Array.isArray(notifications) ? notifications : [];

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window) {
      Notification.requestPermission().then((permission) => {
        setPermission(permission);
      });
    }

    // Listen for push notifications
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.addEventListener('message', (event) => {
          if (event.data && event.data.type === 'NOTIFICATION') {
            handleNotification(event.data.notification);
          }
        });
      });
    }

    // Load existing notifications
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const response = await fetch('/api/notifications');
      const data = await response.json();
      const normalized = Array.isArray(data)
        ? data
        : Array.isArray((data as any)?.notifications)
          ? (data as any).notifications
          : [];
      setNotifications(normalized);
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  };

  const handleNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
    
    // Show browser notification if permission granted
    if (permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/logo.png',
        badge: '/logo.png',
        tag: notification.id,
        requireInteraction: true,
        actions: [
          {
            action: 'view',
            title: 'Voir',
            icon: '/logo.png'
          },
          {
            action: 'dismiss',
            title: 'Ignorer',
            icon: '/close.png'
          }
        ]
      });
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await fetch(`/api/notifications/${notificationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: true })
      });
      
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const sendTestNotification = async () => {
    if (permission === 'granted') {
      new Notification('Test Notification', {
        body: 'This is a test notification from GEOX School',
        icon: '/logo.png',
        badge: '/logo.png'
      });
    } else {
      alert('Notification permission not granted');
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'border-green-200 bg-green-50';
      case 'warning': return 'border-yellow-200 bg-yellow-50';
      case 'error': return 'border-red-200 bg-red-50';
      default: return 'border-blue-200 bg-blue-50';
    }
  };

  return (
    <div className="space-y-4">
      {/* Notification Settings */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">🔔 Gestion des Notifications</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">
              Permission: <span className={`font-medium ${
                permission === 'granted' ? 'text-green-600' : 
                permission === 'denied' ? 'text-red-600' : 'text-yellow-600'
              }`}>
                {permission === 'granted' ? 'Autorisée' : 
                 permission === 'denied' ? 'Refusée' : 'En attente'}
              </span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {permission === 'granted' ? 
                'Vous recevrez des notifications push' : 
                'Activez les notifications pour recevoir des alertes en temps réel'
              }
            </p>
          </div>
          <button
            onClick={sendTestNotification}
            disabled={permission !== 'granted'}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            Test Notification
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Notifications Récentes</h3>
          <p className="text-sm text-gray-600">
            {list.filter(n => !n.isRead).length} non lues
          </p>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {list.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <div className="text-4xl mb-2">🔔</div>
              <p>Aucune notification</p>
            </div>
          ) : (
            list.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-gray-900">
                        {notification.title}
                      </h4>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {new Date(notification.timestamp).toLocaleString()}
                      </span>
                      {notification.actionUrl && (
                        <button className="text-xs text-blue-600 hover:text-blue-800">
                          Voir →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationManager;
