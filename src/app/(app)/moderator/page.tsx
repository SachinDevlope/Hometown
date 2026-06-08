import type { Metadata } from 'next';
import { Shield } from 'lucide-react';
import { requireRole } from '@/lib/auth/current-user';
import { PhasePlaceholder } from '@/components/app/phase-placeholder';

export const metadata: Metadata = { title: 'Moderation' };

export default async function ModeratorPage() {
  await requireRole('MODERATOR', 'ADMIN');
  return (
    <PhasePlaceholder
      icon={Shield}
      title="Moderation"
      description="Member approval, post/comment moderation, and pinned announcements land in P2. Role-based access control is already enforced for this route."
    />
  );
}
