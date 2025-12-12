import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`bg-primary text-white shadow-lg sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'py-1 sm:py-2' : 'py-2 sm:py-3'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative">
              <svg className={`transition-all duration-300 ${isScrolled ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-10 h-10 sm:w-12 sm:h-12'}`} viewBox="0 0 64 64" fill="none">
                {/* Shield Background */}
                <path d="M32 4L8 16V28C8 42 32 58 32 58C32 58 56 42 56 28V16L32 4Z" fill="url(#shield-gradient)" stroke="#FFD700" strokeWidth="2"/>
                <path d="M32 8L12 18V28C12 40 32 54 32 54C32 54 52 40 52 28V18L32 8Z" fill="url(#inner-shield)" opacity="0.9"/>
                
                {/* Thunder/Lightning Bolt */}
                <path d="M35 14L26 32H32L29 50L42 28H36L35 14Z" fill="#FFD700" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                
                {/* Decorative Stars */}
                <path d="M18 22L19 24L21 24L19.5 25.5L20 27L18 26L16 27L16.5 25.5L15 24L17 24L18 22Z" fill="#FFD700" opacity="0.8"/>
                <path d="M46 22L47 24L49 24L47.5 25.5L48 27L46 26L44 27L44.5 25.5L43 24L45 24L46 22Z" fill="#FFD700" opacity="0.8"/>
                
                <defs>
                  <linearGradient id="shield-gradient" x1="32" y1="4" x2="32" y2="58" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1e3a8a"/>
                    <stop offset="50%" stopColor="#1e40af"/>
                    <stop offset="100%" stopColor="#3b82f6"/>
                  </linearGradient>
                  <linearGradient id="inner-shield" x1="32" y1="8" x2="32" y2="54" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.8"/>
                    <stop offset="100%" stopColor="#1e40af" stopOpacity="0.9"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className={`font-bold transition-all duration-300 ${isScrolled ? 'text-base sm:text-lg md:text-xl' : 'text-lg sm:text-xl md:text-2xl'}`}>Fleet Haul Transportation</span>
          </Link>
          
          <div className="hidden md:flex space-x-6 lg:space-x-8">
            <Link to="/" className={`hover:text-gray-300 transition-all duration-300 ${isScrolled ? 'text-xs lg:text-sm' : 'text-sm lg:text-base'}`}>Home</Link>
            <Link to="/about" className={`hover:text-gray-300 transition-all duration-300 ${isScrolled ? 'text-xs lg:text-sm' : 'text-sm lg:text-base'}`}>About</Link>
            <Link to="/contact" className={`hover:text-gray-300 transition-all duration-300 ${isScrolled ? 'text-xs lg:text-sm' : 'text-sm lg:text-base'}`}>Contact</Link>
            <Link to="/news" className={`hover:text-gray-300 transition-all duration-300 ${isScrolled ? 'text-xs lg:text-sm' : 'text-sm lg:text-base'}`}>News</Link>
          </div>
          
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-white/20 mt-2">
            <div className="flex flex-col space-y-3 pt-4">
              <Link 
                to="/" 
                className="hover:text-gray-300 transition duration-300 py-2 px-2 hover:bg-white/10 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className="hover:text-gray-300 transition duration-300 py-2 px-2 hover:bg-white/10 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className="hover:text-gray-300 transition duration-300 py-2 px-2 hover:bg-white/10 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link 
                to="/news" 
                className="hover:text-gray-300 transition duration-300 py-2 px-2 hover:bg-white/10 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                News
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
