'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/db';
import { requireUser } from '@/lib/auth/current-user';
import { canModerateCommunity } from '@/lib/auth/community-access';
import { logActivity } from '@/lib/activity';
import { createRuleSchema, updateRuleSchema } from '@/schemas/community-rule';
import type { ActionState } from '@/actions/types';

async function communitySlug(communityId: string): Promise<string | null> {
  const c = await prisma.community.findUnique({
    where: { id: communityId },
    select: { slug: true },
  });
  return c?.slug ?? null;
}

export async function createRuleAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = createRuleSchema.safeParse({
    communityId: formData.get('communityId'),
    title: formData.get('title'),
    description: formData.get('description'),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { communityId, title, description } = parsed.data;

  if (!(await canModerateCommunity(user, communityId))) {
    return { ok: false, error: 'Only moderators can manage rules.' };
  }

  const count = await prisma.communityRule.count({ where: { communityId } });
  await prisma.communityRule.create({
    data: { communityId, title, description, order: count },
  });

  await logActivity({
    userId: user.id,
    action: 'RULE_CREATED',
    entityType: 'COMMUNITY',
    entityId: communityId,
  });

  const slug = await communitySlug(communityId);
  if (slug) revalidatePath(`/communities/${slug}`);
  return { ok: true };
}

export async function updateRuleAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();

  const parsed = updateRuleSchema.safeParse({
    ruleId: formData.get('ruleId'),
    title: formData.get('title'),
    description: formData.get('description'),
  });
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors };
  }
  const { ruleId, title, description } = parsed.data;

  const rule = await prisma.communityRule.findUnique({
    where: { id: ruleId },
    select: { communityId: true },
  });
  if (!rule) return { ok: false, error: 'Rule not found.' };
  if (!(await canModerateCommunity(user, rule.communityId))) {
    return { ok: false, error: 'Only moderators can manage rules.' };
  }

  await prisma.communityRule.update({
    where: { id: ruleId },
    data: { title, description },
  });

  const slug = await communitySlug(rule.communityId);
  if (slug) revalidatePath(`/communities/${slug}`);
  return { ok: true };
}

export async function deleteRuleAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const ruleId = String(formData.get('ruleId'));
  if (!ruleId) return;

  const rule = await prisma.communityRule.findUnique({
    where: { id: ruleId },
    select: { communityId: true },
  });
  if (!rule) return;
  if (!(await canModerateCommunity(user, rule.communityId))) return;

  await prisma.communityRule.delete({ where: { id: ruleId } });

  const slug = await communitySlug(rule.communityId);
  if (slug) revalidatePath(`/communities/${slug}`);
}
