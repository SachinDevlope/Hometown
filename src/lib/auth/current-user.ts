import 'server-only';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { getSession } from '@/lib/auth/session';
import type { User, UserRole } from '@/generated/prisma';

export type SafeUser = Omit<User, 'password'>;

/** Returns the full DB user for the current session, or null. */
export async function getCurrentUser(): Promise<SafeUser | null> {
  const session = await getSession();
  if (!session?.userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      email: true,
      name: true,
      avatar: true,
      bio: true,
      hometown: true,
      city: true,
      village: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user || !user.isActive) return null;
  return user;
}

/** Like getCurrentUser, but redirects to /login when unauthenticated. */
export async function requireUser(): Promise<SafeUser> {
  const user = await getCurrentUser();
  if (!user) redirect('/login');
  return user;
}

/** Requires the current user to hold one of the given roles. */
export async function requireRole(...roles: UserRole[]): Promise<SafeUser> {
  const user = await requireUser();
  if (!roles.includes(user.role)) redirect('/dashboard');
  return user;
}
