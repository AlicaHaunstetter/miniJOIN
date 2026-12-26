import { Component, inject } from '@angular/core';
import { TaskService } from '../../shared/services/task-service';

@Component({
  imports: [],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
})
export class Board {
  taskService = inject(TaskService);
  tasks = this.taskService.tasks;
}
