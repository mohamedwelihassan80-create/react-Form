import React from 'react'
import {Link} from "react-router-dom"

function Navbar ()  {
  return (
    <>
    
    <div className='flex items-center gap-4 p-3 bg-blue-400 text-white justify-between position-fixed' >



      <div className='flex items-center gap-4'>
      <img src="/images/images.png" alt="logo"  className='w-[90px]'/>
      
      <h1 className='font-bold text-lg'> Casri </h1>
      </div>
    

    <div className ='flex  items-center bg-blue-400 text-white  gap-3 p-4'>
    
    <Link to ='/'>Home</Link>
    <Link to ='/about'>About</Link>
    <Link to ='/contact'>Contact</Link>
    <Link to ='/welcome'>Welcome</Link>

  </div>
    

    <div className='flex items-center p-4 gap-4'>

    <button className='flex items-center bg-green-400 text-white p-2 border rounded-lg hover:bg-red-500'>Sign Up</button>
    <button className='flex items-center bg-yellow-400 text-white p-2 border rounded-lg hover:bg-purple-500'>Login</button>
    
    </div>
    </div>
    
  </>
  )
}

export default Navbar;