import Link from 'next/link';
import { Home, Users, CalendarDays, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getSession } from '@/lib/auth/session';

const features = [
  {
    icon: Users,
    title: 'Local communities',
    desc: 'Find and join communities for your city, village, or neighborhood.',
  },
  {
    icon: CalendarDays,
    title: 'Local events',
    desc: 'Discover, organize, and attend events happening near you.',
  },
  {
    icon: Bell,
    title: 'Stay in the loop',
    desc: 'Get notified about announcements, replies, and events that matter.',
  },
];

export default async function LandingPage() {
  const session = await getSession();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2 font-bold">
          <Home className="size-5 text-primary" />
          Hometown Hub
        </div>
        <div className="flex items-center gap-2">
          {session ? (
            <Button asChild>
              <Link href="/dashboard">Open app</Link>
            </Button>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Get started</Link>
              </Button>
            </>
          )}
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Reconnect with your hometown.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Hometown Hub is the digital community platform that brings your
          village, town, and neighborhood together — online.
        </p>
        <div className="mt-8 flex gap-3">
          <Button size="lg" asChild>
            <Link href={session ? '/dashboard' : '/signup'}>
              {session ? 'Open dashboard' : 'Join your community'}
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/communities">Browse communities</Link>
          </Button>
        </div>

        <div className="mt-20 grid w-full max-w-4xl gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border bg-card p-6 text-left">
              <Icon className="size-8 text-primary" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
