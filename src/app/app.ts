import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskCard } from './pages/board/task-card/task-card';
import { Board } from './pages/board/board';

@Component({
  imports: [RouterOutlet, TaskCard, Board],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('miniJOIN');
}
