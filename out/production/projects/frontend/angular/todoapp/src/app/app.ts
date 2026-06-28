import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddTodo } from './add-todo/add-todo';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AddTodo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'todoapp';
}
