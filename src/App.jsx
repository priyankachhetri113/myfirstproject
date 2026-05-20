import React from 'react'
import Navbar from '../Navbar'
import Hero from './components/Hero'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Footer from './components/Footer'
import About from './components/Pages/About'
import Home from '../components/pages/Home'
import Contact from './components/Pages/Contact'

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Hero/>
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/about" element={<About />} />
  </Routes>
    <Footer/>
    </BrowserRouter>
    </>
    
  )
}

export default App