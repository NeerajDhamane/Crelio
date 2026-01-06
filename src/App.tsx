import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import Projects from './pages/Projects'
import MyProjects from './pages/MyProjects'
import Preview from './pages/Preview'
import Community from './pages/Community'
import View from './pages/View'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/Pricing' element={<Pricing/>}/>
        <Route path='/Projects' element={<Projects/>}/>
        <Route path='/Projects/:projectId' element={<Projects/>}/>
        <Route path='/Projects' element={<MyProjects/>}/>
        <Route path='/Preview/:projectId' element={<Preview/>}/>
        <Route path='/Preview/:projectId' element={<Preview/>}/>
        <Route path='/Preview/:projectId/:versioId' element={<Preview/>}/>
        <Route path='/Community' element={<Community/>}/>        
        <Route path='/View/:projectId' element={<View/>}/>        
        
      </Routes>
    </div>
  )
}

export default App