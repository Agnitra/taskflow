import { format, parseISO } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DeleteTaskAlert } from './delete-task-alert';
import { UpdateStatusCheckbox } from './update-status-checkbox';
import type { Task } from '@/lib/definitions';
import { cn } from '@/lib/utils';

function PriorityBadge({ priority }: { priority: Task['priority'] }) {
  const variant = {
    high: 'destructive',
    medium: 'secondary',
    low: 'outline',
  }[priority];

  return (
    <Badge variant={variant as any} className="capitalize">
      {priority}
    </Badge>
  );
}

export function TaskTable({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-md border border-dashed p-8">
        <p className="text-sm text-muted-foreground">No tasks found. Try adding a new one!</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]"></TableHead>
            <TableHead>Task</TableHead>
            <TableHead className="w-[120px]">Priority</TableHead>
            <TableHead className="w-[150px]">Due Date</TableHead>
            <TableHead className="w-[80px] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id} className={cn(task.status === 'complete' && 'bg-muted/50')}>
              <TableCell>
                <UpdateStatusCheckbox id={task.id} status={task.status} />
              </TableCell>
              <TableCell>
                <div
                  className={cn(
                    'font-medium',
                    task.status === 'complete' && 'text-muted-foreground line-through'
                  )}
                >
                  {task.title}
                </div>
                {task.description && (
                  <div
                    className={cn(
                      'text-sm text-muted-foreground',
                      task.status === 'complete' && 'line-through'
                    )}
                  >
                    {task.description}
                  </div>
                )}
              </TableCell>
              <TableCell>
                <PriorityBadge priority={task.priority} />
              </TableCell>
              <TableCell
                className={cn(
                  'text-sm',
                  task.status === 'complete' && 'text-muted-foreground line-through'
                )}
              >
                {task.dueDate ? format(parseISO(task.dueDate), 'MMM d, yyyy') : 'No due date'}
              </TableCell>
              <TableCell className="text-right">
                <DeleteTaskAlert taskId={task.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
