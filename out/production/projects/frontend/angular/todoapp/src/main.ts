import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { DisplayTodoApp } from './app/display-todo-app/display-todo-app';
import { provideStore } from '@ngrx/store';
import { todoReducer } from './app/add-todo/todo.reducer';

bootstrapApplication(DisplayTodoApp, {
providers:[
  provideStore({todos:todoReducer})
]

});
