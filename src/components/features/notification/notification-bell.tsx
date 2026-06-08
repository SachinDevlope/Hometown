import { getNotifications, getUnreadCount } from '@/services/notification';
import { NotificationMenu } from './notification-menu';

export async function NotificationBell({ userId }: { userId: string }) {
  const [items, unreadCount] = await Promise.all([
    getNotifications(userId, 8),
    getUnreadCount(userId),
  ]);

  return (
    <NotificationMenu
      items={items.map((n) => ({
        id: n.id,
        message: n.message,
        link: n.link,
        read: n.read,
        createdAt: n.createdAt,
      }))}
      unreadCount={unreadCount}
    />
  );
}
