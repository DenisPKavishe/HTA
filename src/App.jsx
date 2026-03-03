import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import HomePage from './Landing Page/HomePage'
import Navbar from './Landing Page/navbar/Navbar'
import PackagePage from './Packages/PackagePage'

function App() {

  return (
    <>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/packages" element={<PackagePage />} />
      
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
