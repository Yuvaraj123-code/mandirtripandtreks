import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar/Navbar';
// import Footer from './components/common/Footer/Footer';
import Home from './components/pages/Home/Home';
import About from './components/pages/About/About';
// import Services from './components/pages/Services/Services';
// import Contact from './components/pages/Contact/Contact';
// import Blogs from './components/pages/Blogs/Blogs';
import TourDetails from './components/pages/TourDetails/TourDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            {/* <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blogs" element={<Blogs />} /> */}
            <Route path="/tour/:id" element={<TourDetails />} />
          </Routes>
        </main>
        {/* <Footer /> */}
      </div>
    </Router>
  );
}

export default App;