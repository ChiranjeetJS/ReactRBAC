import { useState } from "react"
import {useDispatch} from 'react-redux'
import { addTodo } from "./TodoSlice"
export default function AddToDo(){
 const [inputText,setInputText] = useState('')
 const handleInput = (e) => {
 setInputText(e.target.value)
 }
 const dispatch = useDispatch();
    return(
        <>
        <div className="add-todo">
        <input placeholder="Enter task" onChange={(e) => handleInput(e)}></input>
        <button onClick = {() => dispatch(addTodo(inputText))}>Add Todo</button>
        </div>
        {/* <div>
            {todo.map((data)=> <div key={todo.id}> 
               <span>{data.id}</span>
                <span>{data.text}</span>
                <span>{data.isComplete}</span>
            </div>)}
        </div> */}
        </>
    )
}