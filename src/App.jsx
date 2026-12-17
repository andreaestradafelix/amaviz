import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import Faciales from './pages/Faciales';
import LaserIndividual from './pages/LaserIndividual';
import Corporal from './pages/Corporal';
import Faqs from './pages/Faqs';
//import Home from './pages/Home';

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/services'element={<Services />} />
          <Route path='/faciales' element={<Faciales />} />
          <Route path='laserIndividual' element={<LaserIndividual />}/>
          <Route path='/corporal'element={<Corporal />} />
          <Route path="/faqs" element={<Faqs />} />

        </Routes>

      </main>

    </BrowserRouter>
  )
}

export default App
