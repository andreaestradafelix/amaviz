import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Services from './pages/Services';
import Faqs from './pages/Faqs';
import Faciales from './pages/Faciales';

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
          <Route path="/faqs" element={<Faqs />} />

        </Routes>

      </main>

    </BrowserRouter>
  )
}

export default App
