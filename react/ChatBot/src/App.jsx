import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ChatInput from './Components/ChatInput'
import ChatOuptout from './Components/ChatOutput'
import { ChatContext } from './ChatContext'


function App() {
  const {chatList,setChatList} = useContext(ChatContext)
  return (
    <div className = "app-container" >
      <ChatInput/>
      {chatList.map((data,idx) => 
       <ChatOuptout key= {idx}
         data = {data}/>
      )}
      
      
    </div>
  )

}
export default App;