import type { Metadata } from 'next';
import Link from 'next/link';
import { requireUser } from '@/lib/auth/current-user';
import { getComposeCommunities } from '@/services/community';
import { EventForm } from '@/components/features/event/event-form';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = { title: 'Create event' };

export default async function NewEventPage() {
  const user = await requireUser();
  const communities = await getComposeCommunities(
    user.id,
    user.role === 'ADMIN',
  );

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Create an event</h1>
      {communities.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            You need to{' '}
            <Link href="/communities" className="text-primary hover:underline">
              join a community
            </Link>{' '}
            before you can organize an event.
          </CardContent>
        </Card>
      ) : (
        <EventForm
          mode="create"
          communities={communities.map((c) => ({ id: c.id, name: c.name }))}
        />
      )}
    </div>
  );
}
