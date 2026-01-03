import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from "./components/Home"
import About from './components/About'
import Footer from './components/Footer'
import MyProjects from './components/MyProjects'
function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path='about' element={<About/>}/>
        <Route path='projects' element={<MyProjects/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
