import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus, Clock, MapPin, Users } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import {
  getUserCommunities,
  getPendingOwnedCommunities,
} from '@/services/community';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { UpcomingEvents } from '@/components/features/event/upcoming-events';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string }>;
}) {
  const user = await requireUser();
  const { created } = await searchParams;

  const [communities, pending] = await Promise.all([
    getUserCommunities(user.id),
    getPendingOwnedCommunities(user.id),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening in your communities.
        </p>
      </div>

      {created && (
        <p className="rounded-md bg-accent/20 px-4 py-3 text-sm text-accent-foreground">
          Your community was submitted and is awaiting admin approval.
        </p>
      )}

      {pending.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="size-4" />
              Awaiting approval
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {pending.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
              >
                <span>{c.name}</span>
                <Badge variant="secondary">Pending review</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <UpcomingEvents userId={user.id} />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your communities</h2>
        <Button variant="outline" size="sm" asChild>
          <Link href="/communities/new">
            <Plus className="size-4" />
            New
          </Link>
        </Button>
      </div>

      {communities.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
          You haven&apos;t joined any communities yet.{' '}
          <Link href="/communities" className="text-primary hover:underline">
            Explore communities
          </Link>
          .
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((c) => (
            <Card key={c.id}>
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">
                    <Link
                      href={`/communities/${c.slug}`}
                      className="hover:underline"
                    >
                      {c.name}
                    </Link>
                  </CardTitle>
                  {c.membershipRole === 'OWNER' && (
                    <Badge variant="accent">Owner</Badge>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" />
                    {c.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="size-3" />
                    {c.memberCount}
                  </span>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
