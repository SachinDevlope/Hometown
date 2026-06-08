import 'server-only';
import { prisma } from '@/lib/db';
import type { Prisma } from '@/generated/prisma';

export interface CommunityFilter {
  city?: string;
  q?: string;
}

/** Public listing: only approved, active communities. */
export async function listCommunities({ city, q }: CommunityFilter = {}) {
  const where: Prisma.CommunityWhereInput = {
    approvalStatus: 'APPROVED',
    isActive: true,
  };

  if (city) where.city = { equals: city, mode: 'insensitive' };
  if (q) {
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
    ];
  }

  return prisma.community.findMany({
    where,
    orderBy: { memberCount: 'desc' },
    include: {
      category: true,
      creator: { select: { id: true, name: true } },
    },
  });
}

export async function getCommunityBySlug(slug: string) {
  return prisma.community.findUnique({
    where: { slug },
    include: {
      category: true,
      creator: { select: { id: true, name: true, avatar: true } },
      rulesList: { orderBy: { order: 'asc' } },
    },
  });
}

/** All communities a user belongs to (any approved membership). */
export async function getUserCommunities(userId: string) {
  const memberships = await prisma.membership.findMany({
    where: { userId, status: 'APPROVED' },
    include: {
      community: {
        include: { creator: { select: { id: true, name: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
  return memberships.map((m) => ({ ...m.community, membershipRole: m.role }));
}

/** Communities the current user created but are still awaiting approval. */
export async function getPendingOwnedCommunities(userId: string) {
  return prisma.community.findMany({
    where: { creatorId: userId, approvalStatus: 'PENDING' },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getMembership(userId: string, communityId: string) {
  return prisma.membership.findUnique({
    where: { userId_communityId: { userId, communityId } },
  });
}

/** IDs of approved communities where the user is OWNER or MODERATOR. */
export async function getModeratedCommunityIds(
  userId: string,
): Promise<string[]> {
  const rows = await prisma.membership.findMany({
    where: {
      userId,
      status: 'APPROVED',
      role: { in: ['OWNER', 'MODERATOR'] },
    },
    select: { communityId: true },
  });
  return rows.map((r) => r.communityId);
}

export interface ComposeCommunity {
  id: string;
  name: string;
  canAnnounce: boolean;
}

/** Approved communities the user can post into, with announce capability. */
export async function getComposeCommunities(
  userId: string,
  isAdmin: boolean,
): Promise<ComposeCommunity[]> {
  const memberships = await prisma.membership.findMany({
    where: { userId, status: 'APPROVED' },
    select: {
      role: true,
      community: {
        select: { id: true, name: true, approvalStatus: true, isActive: true },
      },
    },
    orderBy: { community: { name: 'asc' } },
  });

  return memberships
    .filter(
      (m) =>
        m.community.approvalStatus === 'APPROVED' && m.community.isActive,
    )
    .map((m) => ({
      id: m.community.id,
      name: m.community.name,
      canAnnounce: isAdmin || m.role === 'OWNER' || m.role === 'MODERATOR',
    }));
}
