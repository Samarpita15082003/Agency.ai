import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services';
import Ourwork from './components/Ourwork'
import Teams from './components/Teams'
import Contactus from './components/Contactus'
import {Toaster} from 'react-hot-toast'
import Footer from './components/Footer'
import Scrolltotop from './components/Scrolltotop'
const App = () => {

  const [theme, setTheme] = useState(
    localStorage.getItem('theme') ? localStorage.getItem('theme'):'light')

  return (
    <BrowserRouter>
    <Scrolltotop/>
      <div className="relative min-h-screen bg-white dark:bg-black">
      <Toaster/>
        <Navbar theme={theme} setTheme={setTheme} />
        <Routes>
          <Route path="/" element={
            <>
            <Hero/>
        <TrustedBy/>
        <Services />
        <Ourwork/>
        <Teams/>
        <Contactus/>
        <Footer theme={theme}/>
            </>
            
            } />
          <Route path="/services" element={<Services />} />
          <Route path="/ourwork" element={<Ourwork />} />
        <Route path="/contactus" element={<Contactus />} /> 
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
