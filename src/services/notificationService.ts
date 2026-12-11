import { NotificationItem } from '../types';
import { storageService } from './storageService';

export const notificationService = {
  scheduleNotification(type: NotificationItem['type'], title: string, body: string, deepLink?: string): NotificationItem {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type,
      title,
      body,
      scheduledAt: new Date().toISOString(),
      read: false,
      deepLink,
    };

    const existing = storageService.getNotifications();
    storageService.saveNotifications([newNotif, ...existing]);

    // Web fallback notification API if supported & permitted
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification(title, { body });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            new Notification(title, { body });
          }
        });
      }
    }

    return newNotif;
  },

  markAllAsRead(): NotificationItem[] {
    const existing = storageService.getNotifications();
    const updated = existing.map((n) => ({ ...n, read: true }));
    storageService.saveNotifications(updated);
    return updated;
  },

  clearAll(): void {
    storageService.saveNotifications([]);
  },
};
