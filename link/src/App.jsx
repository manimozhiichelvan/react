import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Home'
import Nav from './Nav'
import Dest from './Dest'
import DestList from './destList'
import Login from './Login'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Nav/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/dest' element={<Dest/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
