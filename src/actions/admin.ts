'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';
import { requireRole } from '@/lib/auth/current-user';
import { logAudit } from '@/lib/activity';
import { createNotification } from '@/lib/notifications';

async function setCommunityApproval(
  communityId: string,
  status: 'APPROVED' | 'REJECTED',
) {
  const admin = await requireRole('ADMIN');

  const community = await prisma.community.findUnique({
    where: { id: communityId },
    select: { id: true, name: true, creatorId: true, approvalStatus: true },
  });
  if (!community || community.approvalStatus !== 'PENDING') return;

  await prisma.community.update({
    where: { id: communityId },
    data: { approvalStatus: status },
  });

  await logAudit({
    adminId: admin.id,
    action: status === 'APPROVED' ? 'COMMUNITY_APPROVED' : 'COMMUNITY_REJECTED',
    targetType: 'COMMUNITY',
    targetId: communityId,
    metadata: { name: community.name },
  });

  await createNotification({
    recipientId: community.creatorId,
    type: status === 'APPROVED' ? 'COMMUNITY_APPROVED' : 'GENERIC',
    message:
      status === 'APPROVED'
        ? `Your community "${community.name}" was approved and is now live.`
        : `Your community "${community.name}" was not approved.`,
    link: '/dashboard',
  });

  revalidatePath('/admin');
  revalidatePath('/communities');
  revalidatePath('/dashboard');
}

export async function approveCommunityAction(formData: FormData): Promise<void> {
  const communityId = String(formData.get('communityId'));
  if (communityId) await setCommunityApproval(communityId, 'APPROVED');
}

export async function rejectCommunityAction(formData: FormData): Promise<void> {
  const communityId = String(formData.get('communityId'));
  if (communityId) await setCommunityApproval(communityId, 'REJECTED');
}
