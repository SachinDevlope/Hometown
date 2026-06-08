import type { Metadata } from 'next';
import { requireUser } from '@/lib/auth/current-user';
import { CreateCommunityForm } from './create-community-form';

export const metadata: Metadata = { title: 'Create a community' };

export default async function NewCommunityPage() {
  const user = await requireUser();
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Create a community</h1>
        <p className="text-sm text-muted-foreground">
          New communities are reviewed by a platform admin before going live.
        </p>
      </div>
      <CreateCommunityForm defaultCity={user.city ?? ''} />
    </div>
  );
}
