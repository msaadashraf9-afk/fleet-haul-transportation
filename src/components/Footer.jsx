import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-12 sm:mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Fleet Haul Transportation</h3>
            <p className="text-sm sm:text-base text-gray-400">Your trusted partner in freight logistics and transportation services.</p>
          </div>
          
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm sm:text-base text-gray-400">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/about" className="hover:text-white transition">About</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
              <li><a href="/news" className="hover:text-white transition">News</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Services</h4>
            <ul className="space-y-2 text-sm sm:text-base text-gray-400">
              <li>24/7 Dispatch Support</li>
              <li>Load Finding</li>
              <li>Route Planning</li>
              <li>Billing & Paperwork</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm sm:text-base text-gray-400">
              <li>📞 1-800-TRUCK-99</li>
              <li>✉️ Tdispatch93@gmail.com</li>
              <li>📍 123 Logistics Way, Suite 400</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-gray-400">
          <p>&copy; 2025 Fleet Haul Transportation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
