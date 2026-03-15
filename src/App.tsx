import React from 'react';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import VideoHero from './components/VideoHero';
import ProductSlider from './components/ProductSlider';
import FactoryShowcase from './components/FactoryShowcase';
import VideoShorts from './components/VideoShorts';

import About from './components/About';
import Testimonials from './components/Testimonials';
import PartnersSlider from './components/PartnersSlider';
import Footer from './components/Footer';
import PopupForm from './components/PopupForm';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup after a short delay when page loads
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 2000); // 2 second delay

    return () => clearTimeout(timer);
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <VideoHero />
      <ProductSlider />
      <VideoShorts />
      <PartnersSlider />
      <FactoryShowcase />

      <About />
      <Testimonials />
      <Footer />
      <PopupForm isOpen={showPopup} onClose={handleClosePopup} />
    </div>
  );
}

export default App;