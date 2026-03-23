interface Notification {
  id: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
  read: boolean;
  createdAt: string;
}

const notifications: Notification[] = [];

export function createNotification(
  message: string,
  type: Notification["type"] = "info"
): Notification {
  const notification: Notification = {
    id: crypto.randomUUID(),
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notification);
  return notification;
}

export function getUnreadNotifications(): Notification[] {
  return notifications.filter((n) => !n.read);
}

export function markAsRead(id: string): boolean {
  const notification = notifications.find((n) => n.id === id);
  if (!notification) return false;
  notification.read = true;
  return true;
}

export function markAllAsRead(): void {
  notifications.forEach((n) => (n.read = true));
}

export function getNotificationCount(): number {
  return notifications.filter((n) => !n.read).length;
}

export function clearNotifications(): void {
  notifications.length = 0;
}
