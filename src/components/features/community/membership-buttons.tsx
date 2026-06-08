'use client';

import { joinCommunityAction, leaveCommunityAction } from '@/actions/communities';
import { SubmitButton } from '@/components/submit-button';

export function JoinButton({
  communityId,
  className,
}: {
  communityId: string;
  className?: string;
}) {
  return (
    <form action={joinCommunityAction} className={className}>
      <input type="hidden" name="communityId" value={communityId} />
      <SubmitButton size="sm">Join</SubmitButton>
    </form>
  );
}

export function LeaveButton({
  communityId,
  className,
}: {
  communityId: string;
  className?: string;
}) {
  return (
    <form action={leaveCommunityAction} className={className}>
      <input type="hidden" name="communityId" value={communityId} />
      <SubmitButton size="sm" variant="outline">
        Leave
      </SubmitButton>
    </form>
  );
}
