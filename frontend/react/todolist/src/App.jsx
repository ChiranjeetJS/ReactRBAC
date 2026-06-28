import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddToDo from './AddTodo'
import ViewTodo from './ViewTodo'

function App() {

  return (
    <div className="app-container">
      <h1>Todo List</h1>
    <AddToDo/>
    <ViewTodo/>
    </div>
  )
}

export default App
