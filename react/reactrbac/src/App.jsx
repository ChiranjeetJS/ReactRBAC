import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import LoginComp from './Components/LoginComp'
import './App.css'
import NavComp from './Components/NavComp'
import UserContext from './UserContext'
import ViewSchemes from './Components/ViewSchemes'
import AppForm from './Components/AppForm'

export default function App() {
  const [count, setCount] = useState(0)
  const {canApply,viewScheme,currentUser,currentScheme} = useContext(UserContext)
  return (
    <div>
    <NavComp/>
    <h1 className='title'>Jan Suvidha</h1>
    {!currentUser && <LoginComp></LoginComp>}
    {currentUser && <ViewSchemes/>}
    {currentUser && currentScheme && canApply && <AppForm/>}
    </div>

  )
}