import type { Task, TaskPriority, TaskStatus } from './definitions';

// In-memory store for tasks
let tasks: Task[] = [
  {
    id: '1',
    title: 'Design the new landing page',
    description: 'Create wireframes and mockups in Figma.',
    status: 'incomplete',
    priority: 'high',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Develop the authentication flow',
    description: 'Implement login and registration using NextAuth.',
    status: 'incomplete',
    priority: 'high',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Fix the bug on the settings page',
    description: 'The user profile is not updating correctly.',
    status: 'incomplete',
    priority: 'medium',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Write unit tests for the API',
    description: 'Use Jest and React Testing Library.',
    status: 'complete',
    priority: 'low',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Deploy the new version to staging',
    status: 'incomplete',
    priority: 'medium',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Review PR from junior developer',
    description: 'Check for code quality and adherence to style guides.',
    status: 'complete',
    priority: 'low',
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Plan the next sprint',
    description: 'Organize backlog and prioritize tasks for the upcoming sprint.',
    status: 'incomplete',
    priority: 'high',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

const TASKS_PER_PAGE = 5;

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchFilteredTasks(
  currentPage: number,
  status: TaskStatus | 'all',
  priority: TaskPriority | 'all',
): Promise<Task[]> {
  await delay(500); // Simulate DB query time

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = status === 'all' || task.status === status;
    const priorityMatch = priority === 'all' || task.priority === priority;
    return statusMatch && priorityMatch;
  });

  const sortedTasks = filteredTasks.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const startIndex = (currentPage - 1) * TASKS_PER_PAGE;
  const endIndex = startIndex + TASKS_PER_PAGE;

  return sortedTasks.slice(startIndex, endIndex);
}

export async function getTasksPageCount(
  status: TaskStatus | 'all',
  priority: TaskPriority | 'all',
): Promise<number> {
  await delay(100);

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = status === 'all' || task.status === status;
    const priorityMatch = priority === 'all' || task.priority === priority;
    return statusMatch && priorityMatch;
  });

  return Math.ceil(filteredTasks.length / TASKS_PER_PAGE);
}

export async function addTask(taskData: Omit<Task, 'id' | 'createdAt' | 'status'>): Promise<Task> {
  await delay(300);
  const newTask: Task = {
    id: String(Date.now() + Math.random()),
    ...taskData,
    status: 'incomplete',
    createdAt: new Date().toISOString(),
  };
  tasks.unshift(newTask);
  return newTask;
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task | null> {
  await delay(200);
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex !== -1) {
    tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
    return tasks[taskIndex];
  }
  return null;
}

export async function removeTask(id: string): Promise<boolean> {
  await delay(300);
  const initialLength = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  return tasks.length < initialLength;
}
