import { logoutAction } from '@/actions/auth';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { UserAvatar } from '@/components/app/user-avatar';
import type { SafeUser } from '@/lib/auth/current-user';

export function UserMenu({ user }: { user: SafeUser }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <UserAvatar name={user.name} avatar={user.avatar} className="size-9" />
        <div className="hidden sm:block">
          <p className="text-sm font-medium leading-none">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.city}</p>
        </div>
      </div>
      <form action={logoutAction}>
        <Button variant="ghost" size="icon" type="submit" aria-label="Log out">
          <LogOut className="size-4" />
        </Button>
      </form>
    </div>
  );
}
