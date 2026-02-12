import { ListChecks } from 'lucide-react';
import { Suspense } from 'react';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { AddTaskDialog } from '@/components/task-list/add-task-dialog';
import { FilterControls } from '@/components/task-list/filter-controls';
import { Pagination } from '@/components/task-list/pagination';
import { TaskTable } from '@/components/task-list/task-table';
import { fetchFilteredTasks, getTasksPageCount } from '@/lib/data';
import type { TaskStatus, TaskPriority } from '@/lib/definitions';

export default function Home({
  searchParams,
}: {
  searchParams?: {
    page?: string;
    status?: string;
    priority?: string;
  };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  const status = (searchParams?.status as TaskStatus) || 'all';
  const priority = (searchParams?.priority as TaskPriority) || 'all';

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <div className="container mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 md:py-12">
        <header className="flex items-center justify-between">
          <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight md:text-3xl">
            <ListChecks className="h-8 w-8 text-primary" />
            TaskFlow
          </h1>
          <AddTaskDialog />
        </header>

        <main>
          <Card>
            <CardHeader>
              <FilterControls priority={priority} status={status} />
            </CardHeader>
            <CardContent>
              <Suspense key={`${currentPage}-${status}-${priority}`} fallback={<TableSkeleton />}>
                <TaskTableWrapper currentPage={currentPage} status={status} priority={priority} />
              </Suspense>
            </CardContent>
            <CardFooter>
              <Suspense fallback={<Skeleton className="h-9 w-40" />}>
                <PaginationWrapper status={status} priority={priority} />
              </Suspense>
            </CardFooter>
          </Card>
        </main>
      </div>
    </div>
  );
}

async function TaskTableWrapper({
  currentPage,
  status,
  priority,
}: {
  currentPage: number;
  status: TaskStatus;
  priority: TaskPriority;
}) {
  const tasks = await fetchFilteredTasks(currentPage, status, priority);
  return <TaskTable tasks={tasks} />;
}

async function PaginationWrapper({
  status,
  priority,
}: {
  status: TaskStatus;
  priority: TaskPriority;
}) {
  const totalPages = await getTasksPageCount(status, priority);
  return <Pagination totalPages={totalPages} />;
}

function TableSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}
