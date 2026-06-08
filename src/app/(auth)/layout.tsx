import Link from 'next/link';
import { Home } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <Home className="size-6" />
          Hometown Hub
        </Link>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold leading-tight">
            Reconnect with the places that made you.
          </h1>
          <p className="text-primary-foreground/80">
            Join your hometown&apos;s digital community — share news, organize
            events, and stay close to the people and places you care about.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} Hometown Hub
        </p>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
