import { Service, signal } from '@angular/core';
import { Task } from '../interfaces/task';

@Service()
export class TaskService {
  tasks = signal<Task[]>([
    {
      id: 1,
      title: 'Einkaufen',
      description: 'Milch',
      status: 'todo',
      subtasksDone: 0,
      subtasksTotal: 2,
    },
    {
      id: 2,
      title: 'Putzen',
      description: 'Küche',
      status: 'in-progress',
      subtasksDone: 1,
      subtasksTotal: 2,
    },
    {
      id: 3,
      title: 'Lernen',
      description: 'Angular',
      status: 'done',
      subtasksDone: 2,
      subtasksTotal: 2,
    },
  ]);

  addTask(task: Task) {
    this.tasks.update((alt) => [...alt, task]);
  }
}
