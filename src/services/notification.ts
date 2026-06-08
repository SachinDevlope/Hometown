import 'server-only';
import { prisma } from '@/lib/db';

export async function getNotifications(userId: string, limit = 30) {
  return prisma.notification.findMany({
    where: { recipientId: userId },
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
}

export async function getUnreadCount(userId: string): Promise<number> {
  return prisma.notification.count({
    where: { recipientId: userId, read: false },
  });
}
