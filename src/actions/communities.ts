'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth/current-user';
import { createCommunitySchema } from '@/schemas/community';
import { slugify } from '@/lib/utils';
import type { ActionState } from '@/actions/types';

export async function createCommunityAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = createCommunitySchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    city: formData.get('city'),
    village: formData.get('village') ?? '',
    rules: formData.get('rules') ?? '',
  });

  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { name, description, city, village, rules } = parsed.data;

  // Build a unique slug.
  const base = slugify(name);
  let slug = base;
  let suffix = 1;
  while (await prisma.community.findUnique({ where: { slug } })) {
    slug = `${base}-${suffix++}`;
  }

  await prisma.community.create({
    data: {
      name,
      slug,
      description,
      city,
      village: village || null,
      rules: rules || null,
      creatorId: user.id,
      approvalStatus: 'PENDING', // requires platform admin approval
      memberCount: 1,
      memberships: {
        create: { userId: user.id, role: 'OWNER', status: 'APPROVED' },
      },
    },
  });

  revalidatePath('/communities');
  revalidatePath('/dashboard');
  redirect('/dashboard?created=1');
}

export async function joinCommunityAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const communityId = String(formData.get('communityId'));
  if (!communityId) return;

  const community = await prisma.community.findUnique({
    where: { id: communityId },
    select: { id: true, slug: true, approvalStatus: true },
  });
  if (!community || community.approvalStatus !== 'APPROVED') return;

  const existing = await prisma.membership.findUnique({
    where: { userId_communityId: { userId: user.id, communityId } },
  });
  if (existing) return;

  await prisma.$transaction([
    prisma.membership.create({
      data: { userId: user.id, communityId, role: 'MEMBER', status: 'APPROVED' },
    }),
    prisma.community.update({
      where: { id: communityId },
      data: { memberCount: { increment: 1 } },
    }),
  ]);

  revalidatePath(`/communities/${community.slug}`);
  revalidatePath('/communities');
  revalidatePath('/dashboard');
}

export async function leaveCommunityAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const communityId = String(formData.get('communityId'));
  if (!communityId) return;

  const membership = await prisma.membership.findUnique({
    where: { userId_communityId: { userId: user.id, communityId } },
    include: { community: { select: { slug: true } } },
  });
  // Owners cannot leave their own community.
  if (!membership || membership.role === 'OWNER') return;

  await prisma.$transaction([
    prisma.membership.delete({
      where: { userId_communityId: { userId: user.id, communityId } },
    }),
    prisma.community.update({
      where: { id: communityId },
      data: { memberCount: { decrement: 1 } },
    }),
  ]);

  revalidatePath(`/communities/${membership.community.slug}`);
  revalidatePath('/communities');
  revalidatePath('/dashboard');
}
