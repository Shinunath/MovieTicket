import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'

import Order from './components/Order.jsx'
import LoginModal from './components/LoginModal.jsx'

function App() {
  return (
    <>
      <div className="pt-[80px]">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/order" element={<Order />} />
        
      </Routes>

      <Footer />
    </>

  )
}

export default App
