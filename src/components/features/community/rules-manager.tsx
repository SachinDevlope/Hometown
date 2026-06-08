'use client';

import { useActionState, useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ScrollText, Plus, Pencil, Trash2 } from 'lucide-react';
import {
  createRuleAction,
  updateRuleAction,
  deleteRuleAction,
} from '@/actions/community-rules';
import { initialActionState } from '@/actions/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { Button } from '@/components/ui/button';

export interface CommunityRuleItem {
  id: string;
  title: string;
  description: string;
}

export function RulesManager({
  communityId,
  rules,
  canModerate,
}: {
  communityId: string;
  rules: CommunityRuleItem[];
  canModerate: boolean;
}) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const formRef = useRef<HTMLFormElement>(null);
  const [createState, createAction] = useActionState(
    createRuleAction,
    initialActionState,
  );
  const [editState, editAction] = useActionState(
    updateRuleAction,
    initialActionState,
  );

  useEffect(() => {
    if (createState.ok) {
      formRef.current?.reset();
      setAdding(false);
      router.refresh();
    }
  }, [createState.ok, router]);

  useEffect(() => {
    if (editState.ok) {
      setEditingId(null);
      router.refresh();
    }
  }, [editState.ok, router]);

  function handleDelete(ruleId: string) {
    if (!confirm('Delete this rule?')) return;
    const fd = new FormData();
    fd.set('ruleId', ruleId);
    startTransition(() => deleteRuleAction(fd));
  }

  if (rules.length === 0 && !canModerate) return null;

  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold">
          <ScrollText className="size-4" />
          Community rules
        </h2>
        {canModerate && !adding && (
          <Button size="sm" variant="outline" onClick={() => setAdding(true)}>
            <Plus className="size-4" />
            Add rule
          </Button>
        )}
      </div>

      {rules.length === 0 && !adding && (
        <p className="text-sm text-muted-foreground">No rules yet.</p>
      )}

      <ol className="space-y-3">
        {rules.map((rule, i) =>
          editingId === rule.id ? (
            <li key={rule.id}>
              <form action={editAction} className="space-y-2">
                <input type="hidden" name="ruleId" value={rule.id} />
                <Input name="title" defaultValue={rule.title} required />
                <Textarea
                  name="description"
                  rows={2}
                  defaultValue={rule.description}
                  required
                />
                {editState.error && (
                  <p className="text-xs text-destructive">{editState.error}</p>
                )}
                <div className="flex gap-2">
                  <SubmitButton size="sm">Save</SubmitButton>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </li>
          ) : (
            <li key={rule.id} className="flex gap-3">
              <span className="font-semibold text-muted-foreground">{i + 1}.</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{rule.title}</p>
                <p className="text-sm text-muted-foreground">{rule.description}</p>
              </div>
              {canModerate && (
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setEditingId(rule.id)}
                    className="rounded p-1 text-muted-foreground hover:bg-accent/40"
                    aria-label="Edit rule"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleDelete(rule.id)}
                    className="rounded p-1 text-destructive hover:bg-accent/40 disabled:opacity-50"
                    aria-label="Delete rule"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              )}
            </li>
          ),
        )}
      </ol>

      {canModerate && adding && (
        <form ref={formRef} action={createAction} className="mt-4 space-y-2 border-t pt-4">
          <input type="hidden" name="communityId" value={communityId} />
          <Input name="title" placeholder="Rule title" required />
          <Textarea name="description" rows={2} placeholder="Describe the rule" required />
          {createState.error && (
            <p className="text-xs text-destructive">{createState.error}</p>
          )}
          <div className="flex gap-2">
            <SubmitButton size="sm">Add rule</SubmitButton>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setAdding(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
