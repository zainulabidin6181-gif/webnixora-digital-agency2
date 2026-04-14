import 'animate.css'
import { useState } from 'react'
import React from 'react';
import {Routes, Route, } from 'react-router-dom'
import Header from './Layout/Header/Header'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Services from './Pages/Services/Services'
import OurTeam from './Pages/OurTeam/OurTeam'
import Contactus from './Pages/Contactus/Contactus'

function App() {
  return (
    <>
   <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/ourteam" element={<OurTeam />} />
        <Route path="/contactus" element={<Contactus />} />  
    </Routes>
    </>
  )
}

export default App
