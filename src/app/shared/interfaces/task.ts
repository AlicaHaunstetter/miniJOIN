export type TaskStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: number;
  subtasksDone: number;
  subtasksTotal: number;
  title: string;
  description: string;
  status: TaskStatus;
}

export type NewTask = Omit<Task, 'id'>;
