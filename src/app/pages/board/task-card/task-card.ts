import { Component, computed, effect, signal, inject } from '@angular/core';
import { Task } from '../../../shared/interfaces/task';
import { TaskService } from '../../../shared/services/task-service';

@Component({
  imports: [],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  taskService = inject(TaskService);
  tasks = this.taskService.tasks;

  task: Task = {
    id: 1,
    title: 'Fortschritt',
    description: 'Mein erster Task',
    status: 'todo',
    subtasksDone: 1,
    subtasksTotal: 2,
  };

  likes = signal(0);

  addLike() {
    this.likes.update((alt) => alt + 1);
  }

  isPopular = computed(() => this.likes() >= 5);

  logLikes = effect(() => {
    console.log('Likes:', this.likes());
  });

  getProgress(): string {
    const percent = (this.task.subtasksDone * 100) / this.task.subtasksTotal;
    return percent + '%';
  }

  finishSubtask(): void {
    this.task.subtasksDone++;
  }

  changeTitle(newTitle: string) {
    this.task.title = newTitle;
  }
}
