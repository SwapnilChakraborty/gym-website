import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import AmenitiesPage from './pages/AmenitiesPage'
import ClassesPage from './pages/ClassesPage'
import StoriesPage from './pages/StoriesPage'
import AboutPage from './pages/AboutPage'
import JoinPage from './pages/JoinPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="amenities" element={<AmenitiesPage />} />
        <Route path="classes" element={<ClassesPage />} />
        <Route path="stories" element={<StoriesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="join" element={<JoinPage />} />
      </Route>
    </Routes>
  )
}

export default App
