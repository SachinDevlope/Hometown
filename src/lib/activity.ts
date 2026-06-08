import 'server-only';
import { prisma } from '@/lib/db';
import type { Prisma } from '@/generated/prisma';

interface ActivityInput {
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Prisma.InputJsonValue;
}

/**
 * Records a user activity. Best-effort: logging failures never block the
 * primary mutation.
 */
export async function logActivity(input: ActivityInput): Promise<void> {
  try {
    await prisma.activityLog.create({
      data: {
        userId: input.userId,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId,
        metadata: input.metadata,
      },
    });
  } catch (error) {
    console.error('logActivity failed', error);
  }
}

interface AuditInput {
  adminId: string;
  action: string;
  targetType: string;
  targetId: string;
  metadata?: Prisma.InputJsonValue;
}

/** Records a privileged (admin/moderator) action for compliance. */
export async function logAudit(input: AuditInput): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        adminId: input.adminId,
        action: input.action,
        targetType: input.targetType,
        targetId: input.targetId,
        metadata: input.metadata,
      },
    });
  } catch (error) {
    console.error('logAudit failed', error);
  }
}
