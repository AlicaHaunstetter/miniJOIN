import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  title: string = 'Fortschritt';
  subtasksDone: number = 1;
  subtasksTotal: number = 2;

  getProgress(): string {
    const percent = (this.subtasksDone * 100) / this.subtasksTotal;
    return percent + '%';
  }

  finishSubtask(): void {
    this.subtasksDone++;
  }

  changeTitle(newTitle: string) {
    this.title = newTitle;
  }
}
