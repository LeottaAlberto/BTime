export interface NotificationItem {
  notificationId: string;
  avatarUrl?: string | null;
  message: string;
  type: number;
  date: string;
  isRead: boolean;
  destinationUrl?: string | null;
}

export interface NotificationsSummary {
  notifications: NotificationItem[];
  unreadCount: number;
}
