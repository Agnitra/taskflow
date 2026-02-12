'use client';

import { useTransition } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { updateTaskStatus } from '@/lib/actions';
import type { Task } from '@/lib/definitions';
import { useToast } from '@/hooks/use-toast';

export function UpdateStatusCheckbox({ id, status }: { id: Task['id']; status: Task['status'] }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleCheckedChange = (checked: boolean) => {
    startTransition(async () => {
      const newStatus = checked ? 'complete' : 'incomplete';
      const result = await updateTaskStatus(id, newStatus);
      if (result?.message) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    });
  };

  return (
    <Checkbox
      checked={status === 'complete'}
      onCheckedChange={handleCheckedChange}
      disabled={isPending}
      aria-label="Mark task as complete"
    />
  );
}
