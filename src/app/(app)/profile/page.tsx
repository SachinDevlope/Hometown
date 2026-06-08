import type { Metadata } from 'next';
import { MapPin, Mail, Home, CalendarDays } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatRelativeTime } from '@/lib/utils';

export const metadata: Metadata = { title: 'Profile' };

export default async function ProfilePage() {
  const user = await requireUser();
  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const rows = [
    { icon: Mail, label: 'Email', value: user.email },
    { icon: MapPin, label: 'City', value: user.city ?? '—' },
    { icon: Home, label: 'Hometown', value: user.hometown ?? '—' },
    {
      icon: CalendarDays,
      label: 'Joined',
      value: formatRelativeTime(user.createdAt),
    },
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
              {initials}
            </div>
            <div>
              <CardTitle className="text-xl">{user.name}</CardTitle>
              <Badge variant="secondary" className="mt-1">
                {user.role.toLowerCase()}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {user.bio && <p className="text-sm text-muted-foreground">{user.bio}</p>}
          <dl className="divide-y rounded-lg border">
            {rows.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-4 py-3 text-sm"
              >
                <Icon className="size-4 text-muted-foreground" />
                <dt className="w-24 text-muted-foreground">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
