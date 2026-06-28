import { createReducer, on } from "@ngrx/store";
import { Todo } from "../../todo";
import { addTodo, deleteTodo } from "./todo.actions";
import { todo } from "node:test";

export interface TodoState {
  todos:Todo[]
}

export const initialState:TodoState={
    todos:[
        {
            id:1,
            title:"first todo",
            description:"first todo description",
            completed:false
        },
        {
            id:2,
            title:"second todo",
            description:"second todo description",
            completed:false
        },
        {
            id:1,
            title:"third todo",
            description:"third todo description",
            completed:false
        }

    ]
}

export const todoReducer = createReducer(
    initialState,
    on(addTodo,(state,{todo}) =>({
        ...state,
        todos : [...state.todos,todo]
    })),
    on(deleteTodo,(state,{id}) =>({
       ...state,
       todos: state.todos.filter((todo) => todo.id !== id)
    }))
)
