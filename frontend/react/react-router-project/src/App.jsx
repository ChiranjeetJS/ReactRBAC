import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './NavBar'
import { Route,HashRouter as Router,Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import MoreInfo from './MoreInfo'


function App() {
  
   return(
    <Router>
    <div>
            <NavBar/>

      <Routes>
        <Route path='/about' element = {<About/>}></Route>
        <Route path='/more' element = {<MoreInfo/>}></Route>
        <Route path='/' element = {<Home/>}></Route>

      </Routes>
    </div>
    </Router>
   )
}

export default App
