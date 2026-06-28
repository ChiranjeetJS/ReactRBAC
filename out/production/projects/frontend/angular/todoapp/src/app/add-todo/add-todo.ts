import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-todo',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css'
})
export class AddTodo {
  todoDetails : any = null
  topic : string = ''
  description: string = ''
  todoList : any[] = []
   todoForm = new FormGroup(
    {
      topic : new FormControl(''),
      description: new FormControl('')

    }
   )

   addData(){
    debugger
    this.todoDetails = this.todoForm.value;
    this.todoList.push({...this.todoDetails})
    console.log(this.todoDetails)
   }
}
