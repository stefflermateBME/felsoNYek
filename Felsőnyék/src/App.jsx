import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Management from './pages/Management'
import Hunting from './pages/Hunting'
import Membership from './pages/Membership'
import Guest from './pages/Guest'
import News from './pages/News'
import Documents from './pages/Documents'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import Imprint from './pages/Imprint'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell text-sage-100">
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-16 md:py-20 space-y-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/management" element={<Management />} />
            <Route path="/hunting" element={<Hunting />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/guest" element={<Guest />} />
            <Route path="/news" element={<News />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/imprint" element={<Imprint />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
