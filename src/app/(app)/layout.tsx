import Link from 'next/link';
import { Home } from 'lucide-react';
import { requireUser } from '@/lib/auth/current-user';
import { SidebarNav } from '@/components/app/sidebar-nav';
import { UserMenu } from '@/components/app/user-menu';
import { NotificationBell } from '@/components/features/notification/notification-bell';

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-30 border-b bg-background">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold">
            <Home className="size-5 text-primary" />
            <span>Hometown Hub</span>
          </Link>
          <div className="flex items-center gap-1">
            <NotificationBell userId={user.id} />
            <UserMenu user={user} />
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-56 shrink-0 md:block">
          <div className="sticky top-20">
            <SidebarNav role={user.role} />
          </div>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
