import{Routes, Route} from "react-router-dom"
import React from "react"
import Home from "./pages/Home.jsx"
import About from './pages/About.jsx'
import Contact from "./pages/Contact.jsx"
import Welcome from  "./pages/welcome.jsx"

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element ={<Home />} />
      <Route path="/contact" element ={<Contact />} />
      <Route path="/about" element ={<About />} />
      <Route path="/welcome" element ={<Welcome />} />
      
    </Routes>
    


     
    </>
  )
}

export default App;
