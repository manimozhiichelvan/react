import React from 'react'
import Home from './Home'
import Dest from './Dest'
import { Link, Outlet } from 'react-router-dom'
import './Nav.css'


export default function Nav() {
  
  return (
    <div className='nav'>
      <div className='ul'>
      <ul><Link to='/home' className='link'>Home</Link></ul>
      <ul><Link to='/dest' className='link'>Destination</Link></ul>
      <ul><Link to='/login' className='link'>Login</Link></ul>
      
      </div>
      

    </div>
  )
}
