import { createSlice } from "@reduxjs/toolkit"
const taskSlice = createSlice({
    name:"taskslice",
    initialState:{
        tasks:[]
    },
    reducers:{
        addTask : (state,action) => {
            state.tasks.push(action.payload)
        },
        removeTask: (state,action) =>{
           state.tasks = state.tasks.filter(task => task.id !== action.payload)
        },
        completeTask: (state,action) => {
          const task = state.tasks.find(task => task.id === action.payload)
          task.completeTask = true;
            
            
        }
    }

})
export const {addTask,removeTask,completeTask} = taskSlice.actions
export default taskSlice.reducer