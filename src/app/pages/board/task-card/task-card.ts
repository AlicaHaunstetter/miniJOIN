import { Component } from '@angular/core';
import { Task } from '../../../shared/interfaces/task';

@Component({
  imports: [],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  task: Task = {
    id: 1,
    title: 'Fortschritt',
    description: 'Mein erster Task',
    status: 'todo',
    subtasksDone: 1,
    subtasksTotal: 2,
  };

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
