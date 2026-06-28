import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos: [
    {
        id:1,
        text:'First Todo',
        isComplete:false
    },
    {
        id:2,
        text:'Second Todo',
        isComplete:true
    }

]
}
const TodoSlice = createSlice({
    name:'todoSlice',
    initialState,
    reducers : {
        addTodo : (state,payload) =>{
        console.log('Add Todo called')
         console.log(state)
         console.log(payload)
          const newTodo = {
            text:payload.payload,
            id:state.todos.length+1,
            isComplete:false
           }
           console.log(newTodo)
           state.todos.push(newTodo)
        },
        removeTodo :  (state,payload) => {
          state.todos = state.todos.filter((data) => data.id !== payload.payload)
        },
        markComplete: (state,payload) =>{
          state.todos.filter((data) => data.id === payload.payload).forEach((todo) => todo.isComplete = true)
        }
    }

})
export const{addTodo,removeTodo,markComplete} = TodoSlice.actions
export default TodoSlice.reducer