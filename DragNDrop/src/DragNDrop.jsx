import { useState } from "react"

const pendingList = [
  {
    name:'task1',
    id:1,
  },
   {
    name:'task2',
    id:2,
  },
   {
    name:'task3',
    id:3,
  }
]
const completed = [
   {
    name:'task4',
    id:4,
  },
   {
    name:'task5',
    id:5,
  }
]



function DragNDrop(){
    const [completedTask,setCompleted] = useState(completed)
    const [pendingTask,setPending] = useState(pendingList)
    const handleDragStart = (e,col, item) => {
   e.dataTransfer.setData('column',JSON.stringify(col))
   e.dataTransfer.setData('item',JSON.stringify(item))
}
const handleDragOver = (e) => {
    e.preventDefault();
}
const handleDrop = (e) => {
  e.preventDefault()
  const col = JSON.parse(e.dataTransfer.getData('column'))
  const item = JSON.parse(e.dataTransfer.getData('item'))

  if(col === 'pending'){
    setPending((pending) => pending.filter((data => data.id !== item.id)))
    setCompleted((data) => [...data,item])
  }
  else if(col === 'completed'){
    setCompleted((completed) => completed.filter((data) => data.id !== item.id))
    setPending((pending) => [...pending,item] )
  }

}
    return(
        <div className="container"> 
        <h1>
            Tasks
        </h1>
        <div  className="grid-display">
          {pendingTask.map((pending) => <div className="display-list">
            <div key={pending.id} className="display-item" draggable onDragStart={(e) => handleDragStart(e,"pending",pending)}
                onDragOver={(e)=>handleDragOver(e)} onDrop={(e) => handleDrop(e)}>
            {pending.name}
            </div>
          </div>)}
          {completedTask.map((complete) => <div className="display-list">
            <div key={complete.id} className="display-item" draggable onDragStart={(e) => handleDragStart(e,"completed",complete)}
                onDragOver={(e)=>handleDragOver(e)} onDrop={(e) => handleDrop(e)}>
                {complete.name}
            </div>
          </div>)}
        </div>
        </div>
    )
}

export default DragNDrop