'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Newspaper,
  Users,
  CalendarDays,
  Bell,
  User,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/generated/prisma';

const baseLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/feed', label: 'Feed', icon: Newspaper },
  { href: '/communities', label: 'Communities', icon: Users },
  { href: '/events', label: 'Events', icon: CalendarDays },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/profile', label: 'Profile', icon: User },
];

export function SidebarNav({ role }: { role: UserRole }) {
  const pathname = usePathname();

  const links = [...baseLinks];
  if (role === 'MODERATOR' || role === 'ADMIN') {
    links.push({ href: '/moderator', label: 'Moderation', icon: Shield });
  }
  if (role === 'ADMIN') {
    links.push({ href: '/admin', label: 'Admin', icon: ShieldCheck });
  }

  return (
    <nav className="flex flex-col gap-1">
      {links.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
