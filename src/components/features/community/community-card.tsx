import Link from 'next/link';
import { MapPin, Users } from 'lucide-react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { JoinButton, LeaveButton } from './membership-buttons';

export interface CommunityCardData {
  id: string;
  name: string;
  slug: string;
  description: string;
  city: string;
  village: string | null;
  memberCount: number;
  category?: { name: string } | null;
}

export function CommunityCard({
  community,
  isMember,
}: {
  community: CommunityCardData;
  isMember: boolean;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-1">
            <Link href={`/communities/${community.slug}`} className="hover:underline">
              {community.name}
            </Link>
          </CardTitle>
          {community.category && (
            <Badge variant="secondary">{community.category.name}</Badge>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-3" />
            {community.village ? `${community.village}, ` : ''}
            {community.city}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3" />
            {community.memberCount}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {community.description}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/communities/${community.slug}`}>View</Link>
        </Button>
        {isMember ? (
          <LeaveButton communityId={community.id} className="ml-auto" />
        ) : (
          <JoinButton communityId={community.id} className="ml-auto" />
        )}
      </CardFooter>
    </Card>
  );
}
