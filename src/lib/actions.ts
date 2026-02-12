// @ts-nocheck
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import { addTask, removeTask, updateTask } from './data';
import type { Task, TaskPriority, TaskStatus } from './definitions';

const TaskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, { message: 'Title is required.' }),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z
    .string()
    .optional()
    .refine((date) => !date || !isNaN(Date.parse(date)), {
      message: 'Invalid date format.',
    }),
  status: z.enum(['incomplete', 'complete']),
});

const CreateTaskSchema = TaskSchema.omit({ id: true, status: true });

export type State = {
  errors?: {
    title?: string[];
    description?: string[];
    priority?: string[];
    dueDate?: string[];
  };
  message?: string | null;
};

export async function createTask(prevState: State, formData: FormData) {
  const validatedFields = CreateTaskSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    priority: formData.get('priority'),
    dueDate: formData.get('dueDate'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Task.',
    };
  }

  const { title, description, priority, dueDate } = validatedFields.data;

  try {
    const newTask: Omit<Task, 'id' | 'createdAt' | 'status'> = {
      title,
      description,
      priority,
      dueDate,
    };
    await addTask(newTask);
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create Task.',
    };
  }

  revalidatePath('/');
  return { message: 'Task created successfully' };
}

export async function updateTaskStatus(id: string, status: TaskStatus) {
  try {
    await updateTask(id, { status });
  } catch (error) {
    return { message: 'Database Error: Failed to Update Task Status.' };
  }
  revalidatePath('/');
}

export async function deleteTask(id: string) {
  try {
    await removeTask(id);
  } catch (error) {
    return { message: 'Database Error: Failed to Delete Task.' };
  }
  revalidatePath('/');
}
