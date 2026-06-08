import 'server-only';
import { prisma } from '@/lib/db';
import type { NotificationType } from '@/generated/prisma';

interface NotificationInput {
  recipientId: string;
  type: NotificationType;
  message: string;
  link?: string;
}

/**
 * Creates a notification for a recipient. Never notifies a user about their
 * own action (recipientId === actorId is filtered by callers). Best-effort.
 */
export async function createNotification(
  input: NotificationInput,
): Promise<void> {
  try {
    await prisma.notification.create({
      data: {
        recipientId: input.recipientId,
        type: input.type,
        message: input.message,
        link: input.link,
      },
    });
  } catch (error) {
    console.error('createNotification failed', error);
  }
}
