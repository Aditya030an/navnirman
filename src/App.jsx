
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Component/Home';
import Navbar from './Component/Navbar';
import Turnkey from './Component/Turnkey';
import Career from './Component/Career'

import Interior from './Component/Interior'
import Footer from './Component/footer'
import About from './Component/About'
import Project from './Component/Project'

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Turnkey" element={<Turnkey />} />
          <Route path="/Career" element={<Career />} />
         
          <Route path="/Interior" element={<Interior />} />
          <Route path="/about" element={<About />} />
          <Route path="/Project" element={<Project />} />


        </Routes>
        <Footer></Footer>

      </div>
    </Router>
  );
}

export default App;