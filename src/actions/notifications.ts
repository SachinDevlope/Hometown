'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth/current-user';

export async function markAsReadAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const notificationId = String(formData.get('notificationId'));
  if (!notificationId) return;

  // Ownership check: only update the recipient's own notification.
  await prisma.notification.updateMany({
    where: { id: notificationId, recipientId: user.id },
    data: { read: true },
  });

  revalidatePath('/notifications');
}

export async function markAllReadAction(): Promise<void> {
  const user = await requireUser();
  await prisma.notification.updateMany({
    where: { recipientId: user.id, read: false },
    data: { read: true },
  });
  revalidatePath('/notifications');
}
