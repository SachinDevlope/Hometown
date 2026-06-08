import type { LucideIcon } from 'lucide-react';

export function PhasePlaceholder({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed p-12 text-center">
        <Icon className="size-10 text-muted-foreground" />
        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
