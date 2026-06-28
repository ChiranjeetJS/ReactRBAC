import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {configureStore, } from '@reduxjs/toolkit'
import todoSliceReducer from './TodoSlice.js' 
import { Provider } from 'react-redux'

const todoStore = configureStore({
  reducer:{
    todoReduce : todoSliceReducer
  }

})
createRoot(document.getElementById('root')).render(
  <Provider store = {todoStore}>
  <StrictMode>
    <App />
  </StrictMode>
  </Provider>
)
