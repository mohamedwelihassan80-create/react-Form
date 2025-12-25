
import Navbar from '../components/Navbar';
import React,{useState} from 'react';

function Contact() {
  const [form, setForm] = useState({
  firstName:"",
  lastName:"",
  email:"",
  password:"",
  message:"",
  
  }
)
function handleSubmit(e){
  e.preventDefault()
  alert("Thank you we received your response!")
}
  return (
  <>
  
<div className=' min-h-screen bg-green-200  flex items-center justify-center p-2 gap-3'>

<form onSubmit={handleSubmit} className=' flex flex-col  gap-3 bg-white border  p-4'>
    
<h1 className='font-bold text-lg'>Contact Us</h1>

<div className='grid grid-cols-2  gap-3'>
  <div>
 <input onChange={(e) => setForm({...form, firstName: e.target.value})} value={form.firstName} type="text" placeholder='Your first Name...' className='p-3 border w-full  rounded-lg' required />
 </div>

<div>
 <input onChange={(e) => setForm({...form, lastName: e.target.value})} value={form.lastName} type="text" placeholder='Enter your last Name...' className='p-3 w-full border rounded-lg' required />
 </div>
 </div>

 <div>
 <input onChange={(e) => setForm({...form,email:e.target.value})} value={form.email} type="email" placeholder='Enter your Email Here ...' className='p-3 w-full border rounded-lg'required />
 </div>

 <div>
 <input onChange={(e) => setForm({...form, password:e.target.value})} value={form.password} type="password"  placeholder='Enter your Password' className='p-3 w-full border rounded-lg'required/>
 </div>
 

  <textarea onChange={(e) => setForm({...form, message:e.target.value})} value={form.message}  className='p-2 border rounded-lg' placeholder='Your Message' rows = '6'/>
  
  <button type='submit' className=' p-2 bg-green-200 border rounded-lg'>Send us a querry
    </button>
    </form>
    </div>
    
  </>
  )
}

export default Contact;