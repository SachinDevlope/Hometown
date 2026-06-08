import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { listCommunities } from '@/services/community';
import { prisma } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CommunityCard } from '@/components/features/community/community-card';

export const metadata: Metadata = { title: 'Communities' };

export default async function CommunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string }>;
}) {
  const user = await requireUser();
  const { q, city } = await searchParams;

  const [communities, memberships] = await Promise.all([
    listCommunities({ q, city }),
    prisma.membership.findMany({
      where: { userId: user.id, status: 'APPROVED' },
      select: { communityId: true },
    }),
  ]);
  const memberIds = new Set(memberships.map((m) => m.communityId));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Communities</h1>
          <p className="text-sm text-muted-foreground">
            Discover and join communities near you.
          </p>
        </div>
        <Button asChild>
          <Link href="/communities/new">
            <Plus className="size-4" />
            Create community
          </Link>
        </Button>
      </div>

      <form className="flex gap-2" action="/communities">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="q"
            defaultValue={q}
            placeholder="Search communities..."
            className="pl-9"
          />
        </div>
        <Input
          name="city"
          defaultValue={city}
          placeholder="City"
          className="max-w-[10rem]"
        />
        <Button type="submit" variant="secondary">
          Search
        </Button>
      </form>

      {communities.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
          No communities found. Be the first to{' '}
          <Link href="/communities/new" className="text-primary hover:underline">
            create one
          </Link>
          .
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((c) => (
            <CommunityCard
              key={c.id}
              community={c}
              isMember={memberIds.has(c.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
