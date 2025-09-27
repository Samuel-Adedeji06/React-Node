// import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import React from 'react'
import NavBar from './component/NavBar'
import Note from './pages/Note'



// import './App.css'




const App = () => {
  return (
    <>
    <NavBar/>
      <Routes>
        <Route path= "/" element= {<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path= "/note" element={<Note/>} />
  
      </Routes>
    </>
  )
}

export default App
