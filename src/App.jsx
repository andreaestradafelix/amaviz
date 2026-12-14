import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Faqs from './pages/Faqs';

//import Home from './pages/Home';

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/faqs" element={<Faqs />} />

        </Routes>

      </main>

    </BrowserRouter>
  )
}

export default App
