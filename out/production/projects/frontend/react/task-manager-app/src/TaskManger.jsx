import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { addTask,removeTask,completeTask } from "./taskSlice"

export default function TaskManager(){
    const [title,setTitle] = useState('')
    const [description,setDescription] = useState('')
    const dispatch = useDispatch()
    const [id,setId] = useState(1)
    const tasks = useSelector((state) => state.tasks)
    console.log(tasks)
    const handleTask =() =>{
    const newId = id + 1
       const task = {
           id:newId,
           title,
           description,
           completed:false
        }
        dispatch(addTask(task))
        setId(newId)
    }
    return(
        <div className="container-div">
        <div className="inner-div">
        <h1>Add and Manage Your Task</h1>
        <input type="text" placeholder="Title" onChange={(e) => setTitle(e.target.value)} ></input>
        <input type="text" placeholder="Description" onChange={(e) => setDescription(e.target.value)}></input>
        <button onClick = {()=> handleTask()} >Add Task</button>
        </div>
        <div className="task-grid">
        {tasks.map((task) => (
            <div className="task-card" style = {{backgroundColor:task.completeTask?"green":"yellow"}} key={task.id}>
                <h3 className="task-title">{task.title}</h3>
                <p className="task-desc">{task.description}</p>
                <h6>{task.completed}</h6>
                <button onClick={()=> dispatch(removeTask(task.id))}> Delete Task</button>
                <button onClick={()=> dispatch(completeTask(task.id))}>Complete task</button>
                </div>
        ))}
        </div>
        </div>
    )
}