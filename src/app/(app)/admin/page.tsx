import type { Metadata } from 'next';
import { ShieldCheck, MapPin } from 'lucide-react';
import { requireRole } from '@/lib/auth/current-user';
import { prisma } from '@/lib/db';
import {
  approveCommunityAction,
  rejectCommunityAction,
} from '@/actions/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SubmitButton } from '@/components/submit-button';
import { formatRelativeTime } from '@/lib/utils';

export const metadata: Metadata = { title: 'Admin' };

export default async function AdminPage() {
  await requireRole('ADMIN');

  const [pending, recentAudit] = await Promise.all([
    prisma.community.findMany({
      where: { approvalStatus: 'PENDING' },
      orderBy: { createdAt: 'asc' },
      include: { creator: { select: { name: true } } },
    }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 15,
      include: { admin: { select: { name: true } } },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="size-6 text-primary" />
        <h1 className="text-2xl font-bold">Platform admin</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Community approvals ({pending.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {pending.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No communities awaiting review.
            </p>
          ) : (
            pending.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="min-w-0">
                  <p className="font-medium">{c.name}</p>
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="size-3" />
                    {c.city} · by {c.creator.name}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {c.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <form action={approveCommunityAction}>
                    <input type="hidden" name="communityId" value={c.id} />
                    <SubmitButton size="sm">Approve</SubmitButton>
                  </form>
                  <form action={rejectCommunityAction}>
                    <input type="hidden" name="communityId" value={c.id} />
                    <SubmitButton size="sm" variant="outline">
                      Reject
                    </SubmitButton>
                  </form>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent audit log</CardTitle>
        </CardHeader>
        <CardContent>
          {recentAudit.length === 0 ? (
            <p className="text-sm text-muted-foreground">No actions logged yet.</p>
          ) : (
            <ul className="divide-y text-sm">
              {recentAudit.map((a) => (
                <li key={a.id} className="flex items-center justify-between py-2">
                  <span>
                    <span className="font-medium">{a.admin.name}</span>{' '}
                    <span className="text-muted-foreground">
                      {a.action.replaceAll('_', ' ').toLowerCase()} ({a.targetType.toLowerCase()})
                    </span>
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatRelativeTime(a.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
