import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Player from './Player'
import Upload from './Upload'
import Profile from './Profile'
import Learning from './Learning'
import Lesson from './Lesson'
import Tutor from './Tutor'
import ThemeToggle from './ThemeToggle'

function App() {
  return (
    <BrowserRouter>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/player" element={<Player />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/learning/:maqam" element={<Lesson />} />
        <Route path="/tutor" element={<Tutor />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
