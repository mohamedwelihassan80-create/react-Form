import React, {useState} from 'react'
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';


 
function Home () {
  const navigate = useNavigate()
  return (
    <>
    <Navbar />
    <button onClick={()=> navigate("/about")} className='bg-green-300 border rounded-lg p-2'>Go to About Page</button>
    </>
    
 
  )
}

export default Home;