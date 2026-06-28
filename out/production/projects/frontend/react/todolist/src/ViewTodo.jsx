import { useDispatch, useSelector } from "react-redux"
import { markComplete, removeTodo } from "./TodoSlice";

export default function ViewTodo(){
    const todos = useSelector(state => state.todoReduce.todos)
    const dispatch = useDispatch();
  //  console.log(state.todoSlice)
    console.log(todos)
    return(
        <>
        {todos.map((todo) => <div className = "view-div" key={todo.id}> 
            <div className="list-div">
          <span style={{padding:"5px"}}>{todo.text}</span>
          <button style={{backgroundColor:"green",padding:"5px",borderRadius:"5px"}} disabled={todo.isComplete}
          onClick = {() => dispatch(markComplete(todo.id))}>{todo.isComplete?"Completed":"Mark Complete"}</button>
          <button style={{backgroundColor:"red",padding:"5px",borderRadius:"5px"}}
          onClick={()=>dispatch(removeTodo(todo.id))}>Remove</button>
          </div>
        </div>)}
        </>
    )
}