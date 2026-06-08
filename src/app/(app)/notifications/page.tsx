import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCheck } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { getNotifications, getUnreadCount } from '@/services/notification';
import { markAsReadAction, markAllReadAction } from '@/actions/notifications';
import { Button } from '@/components/ui/button';
import { SubmitButton } from '@/components/submit-button';
import { cn, formatRelativeTime } from '@/lib/utils';

export const metadata: Metadata = { title: 'Notifications' };

export default async function NotificationsPage() {
  const user = await requireUser();
  const [items, unread] = await Promise.all([
    getNotifications(user.id, 50),
    getUnreadCount(user.id),
  ]);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            {unread} unread
          </p>
        </div>
        {unread > 0 && (
          <form action={markAllReadAction}>
            <SubmitButton size="sm" variant="outline">
              <CheckCheck className="size-4" />
              Mark all read
            </SubmitButton>
          </form>
        )}
      </div>

      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
          You&apos;re all caught up.
        </p>
      ) : (
        <ul className="divide-y rounded-xl border bg-card">
          {items.map((n) => (
            <li
              key={n.id}
              className={cn(
                'flex items-center justify-between gap-3 px-4 py-3',
                !n.read && 'bg-accent/15',
              )}
            >
              <Link
                href={n.link ?? '/notifications'}
                className="min-w-0 flex-1"
              >
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-muted-foreground">
                  {formatRelativeTime(n.createdAt)}
                </p>
              </Link>
              {!n.read && (
                <form action={markAsReadAction}>
                  <input type="hidden" name="notificationId" value={n.id} />
                  <Button type="submit" size="sm" variant="ghost">
                    Mark read
                  </Button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
