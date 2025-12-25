
import React, { useState, useEffect } from 'react';


import Navbar from '../components/Navbar';
import { data } from 'react-router-dom';

function Welcome() {
  
  useEffect(() => {
 console.log("Welcome component mounted");
  },[]);

  const [count, setCount] = useState(0)
  useEffect(() => {
    console.log("count");
},[count]);

const[form, setForm] = useState("")
useEffect(() =>{
document.title=form
},[form])

const [users, setUsers] = useState([])

useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => console.log(data));
}, []);

  




  return(
    <>
    <Navbar />
    <div>
   <h1>Welcome page</h1>
   
   <input onChange={(e)=> setForm(e.target.value)} className='p-2 border rounded-lg bg-green-300'/>
   <button onClick={() => setCount(count +1)} className='p-2 bg-blue-400 rounded-lg'>increment </button>

   <p>The code cause an infinite loop because the state updates itself every now and then until you stop it</p>


   
    </div>
 </>
  )
}

  
  

    
  
  
    
  


export default Welcome;