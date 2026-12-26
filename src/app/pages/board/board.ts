import { Component } from '@angular/core';
import { Task } from '../../shared/interfaces/task';

@Component({
  imports: [],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
})
export class Board {
  tasks: Task[] = [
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
  ];
}
