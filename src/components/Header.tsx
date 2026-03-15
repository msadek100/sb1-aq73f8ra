import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkBackground, setIsDarkBackground] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Define sections and their background colors
      const sections = [
        { start: 0, end: windowHeight, isDark: true }, // VideoHero - dark
        { start: windowHeight, end: windowHeight * 2, isDark: false }, // ProductSlider - white
        { start: windowHeight * 2, end: windowHeight * 3, isDark: false }, // NutritionBenefits - white
        { start: windowHeight * 3, end: windowHeight * 4, isDark: false }, // FactoryShowcase - light
        { start: windowHeight * 4, end: windowHeight * 5, isDark: true }, // VideoShorts - dark
        { start: windowHeight * 5, end: windowHeight * 6, isDark: false }, // ProductGrid - white
        { start: windowHeight * 6, end: windowHeight * 7, isDark: false }, // About - light
        { start: windowHeight * 7, end: windowHeight * 8, isDark: true }, // Testimonials - dark
        { start: windowHeight * 8, end: windowHeight * 9, isDark: false }, // Partners - light
        { start: windowHeight * 9, end: Infinity, isDark: true }, // Footer - dark
      ];
      
      // Find current section
      const currentSection = sections.find(section => 
        scrollY >= section.start && scrollY < section.end
      );
      
      if (currentSection) {
        setIsDarkBackground(currentSection.isDark);
      }
    };

    // Initial check
    handleScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-md transition-all duration-300 ${
      isDarkBackground ? 'text-white' : 'text-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2">
          <div className="flex items-center space-x-2 animate-slide-in-left">
            <img
              src="https://res.cloudinary.com/dggezuxyw/image/upload/f_auto,q_auto,w_200/v1757341519/Aleef-Logo_xqm7xp.png"
              alt="Aleef Logo"
             className="w-28 h-28 object-contain transform scale-150 hover:scale-155 transition-transform duration-200 animate-bounce-in"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 animate-fade-in-up animation-delay-200">
            <a href="#home" className="hover:text-orange-500 transition-all duration-200 hover:scale-110 hover:-translate-y-1">Home</a>
            <a href="https://aleefshop.lovable.app/" className="hover:text-orange-500 transition-all duration-200 hover:scale-110 hover:-translate-y-1">Shop</a>
            <a href="#about" className="hover:text-orange-500 transition-all duration-200 hover:scale-110 hover:-translate-y-1">About</a>
            <a href="#contact" className="hover:text-orange-500 transition-all duration-200 hover:scale-110 hover:-translate-y-1">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4 animate-slide-in-right">
            <a 
              href="#pet-stories"
              className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-all duration-200 hover:scale-105 hover:shadow-lg animate-glow"
              onClick={(e) => {
                e.preventDefault();
                // Track Pet Stories button click
                if (typeof gtag !== 'undefined') {
                  gtag('event', 'click', {
                    event_category: 'navigation',
                    event_label: 'pet_stories_header',
                    custom_parameter_1: 'aleef_cta_click'
                  });
                }
                const element = document.getElementById('pet-stories');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            >
              Pet Stories
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden backdrop-blur-md border-t transition-all duration-300 ${
            isDarkBackground 
              ? 'bg-gray-900/90 border-gray-700/20 text-white' 
              : 'bg-white/90 border-gray-200/20 text-gray-900'
          }`}>
            <nav className="py-4 space-y-4">
              <a href="#home" className="block px-4 py-2 hover:text-orange-500 transition-colors duration-200">Home</a>
              <a href="https://aleefshop.lovable.app/" className="block px-4 py-2 hover:text-orange-500 transition-colors duration-200">Shop</a>
              <a href="#about" className="block px-4 py-2 hover:text-orange-500 transition-colors duration-200">About</a>
              <a href="#contact" className="block px-4 py-2 hover:text-orange-500 transition-colors duration-200">Contact</a>
              <div className="px-4 pt-2">
                <a 
                  href="#pet-stories"
                  className="block w-full bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors duration-200 text-center"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    const element = document.getElementById('pet-stories');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  Pet Stories
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;