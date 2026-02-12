export type Task = {
  id: string;
  title: string;
  description?: string;
  status: 'incomplete' | 'complete';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt: string;
};

export type TaskStatus = 'all' | 'complete' | 'incomplete';
export type TaskPriority = 'all' | 'low' | 'medium' | 'high';
