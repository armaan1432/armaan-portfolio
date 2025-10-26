import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import LandingPage from './pages/LandingPage'
import AboutMe from './pages/AboutMe'
import WebsiteDevelopment from './pages/WebsiteDevelopment'
import ContentWriting from './pages/ContentWriting'
import MusicAndRap from './pages/MusicAndRap'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <ScrollToTop /> {/* Scroll to top on navigation */}
      <div className="min-h-screen">
        <Nav />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/aboutme" element={<AboutMe />} />
          <Route path="/website-development" element={<WebsiteDevelopment />} />
          <Route path="/content-writing" element={<ContentWriting />} />
          <Route path="/music-and-rap" element={<MusicAndRap />} />
        </Routes>
      </div>
    </>
  )
}
