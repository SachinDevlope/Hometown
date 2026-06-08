import 'server-only';
import { prisma } from '@/lib/db';
import type { MembershipRole, UserRole } from '@/generated/prisma';

export interface AccessActor {
  id: string;
  role: UserRole;
}

/** Approved membership role for a user in a community, or null. */
export async function getMembershipRole(
  userId: string,
  communityId: string,
): Promise<MembershipRole | null> {
  const m = await prisma.membership.findUnique({
    where: { userId_communityId: { userId, communityId } },
    select: { role: true, status: true },
  });
  if (!m || m.status !== 'APPROVED') return null;
  return m.role;
}

/** True when the user is an approved member of the community. */
export async function isApprovedMember(
  userId: string,
  communityId: string,
): Promise<boolean> {
  return (await getMembershipRole(userId, communityId)) !== null;
}

/**
 * True when the actor can moderate the community: platform ADMIN, or the
 * community's OWNER / MODERATOR.
 */
export async function canModerateCommunity(
  actor: AccessActor,
  communityId: string,
): Promise<boolean> {
  if (actor.role === 'ADMIN') return true;
  const role = await getMembershipRole(actor.id, communityId);
  return role === 'OWNER' || role === 'MODERATOR';
}
