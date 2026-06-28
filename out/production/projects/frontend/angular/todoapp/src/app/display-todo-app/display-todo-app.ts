import { Component } from '@angular/core';
import { selectAllTodos } from '../add-todo/todo.selector';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from '../../todo';
import { TodoState } from '../add-todo/todo.reducer';

@Component({
  selector: 'app-display-todo-app',
  imports: [],
  templateUrl: './display-todo-app.html',
  styleUrl: './display-todo-app.css'
})
export class DisplayTodoApp {
  todos$:Observable<Todo[]> = this.store.select(selectAllTodos);

  constructor(private store:Store<{todos:TodoState}>){

  }
}
