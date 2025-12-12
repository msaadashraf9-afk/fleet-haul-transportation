import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    drivers: 0,
    loads: 0,
    satisfaction: 0,
    years: 0
  });

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      drivers: 500,
      loads: 5000,
      satisfaction: 98,
      years: 10
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setStats({
        drivers: Math.floor((targets.drivers / steps) * step),
        loads: Math.floor((targets.loads / steps) * step),
        satisfaction: Math.floor((targets.satisfaction / steps) * step),
        years: Math.floor((targets.years / steps) * step)
      });

      if (step >= steps) {
        setStats(targets);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goToFAQ = () => {
    navigate('/contact');
    setTimeout(() => {
      const faqSection = document.getElementById('faq-section');
      if (faqSection) {
        faqSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              Fleet Haul Transportation Services
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 leading-relaxed">
              24/7 dispatch support, load finding, and logistics management for owner-operators and fleet owners
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <button onClick={scrollToServices} className="bg-white text-primary px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 text-sm sm:text-base shadow-lg">
                Get Started
              </button>
              <button onClick={goToFAQ} className="border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-white hover:text-primary hover:scale-105 transition-all duration-300 text-sm sm:text-base">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary">
            <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop" alt="Truck on highway" className="w-full h-40 sm:h-48 md:h-52 object-cover rounded-lg mb-3 sm:mb-4 hover:scale-105 transition-transform duration-300" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 hover:text-primary transition-colors">24/7 Support</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Round-the-clock dispatch services ensuring you never miss an opportunity
            </p>
          </div>
          
          <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop" alt="Freight loading" className="w-full h-40 sm:h-48 md:h-52 object-cover rounded-lg mb-3 sm:mb-4 hover:scale-105 transition-transform duration-300" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 hover:text-primary transition-colors">Best Loads</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Access to premium freight boards and exclusive direct shipper contracts
            </p>
          </div>
          
          <div className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=300&fit=crop" alt="Route planning" className="w-full h-40 sm:h-48 md:h-52 object-cover rounded-lg mb-3 sm:mb-4 hover:scale-105 transition-transform duration-300" />
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-4 hover:text-primary transition-colors">Smart Routes</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Optimized routing to maximize your profits and minimize deadhead miles
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-100 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 text-center">
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">{stats.drivers}+</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600">Active Drivers</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">{stats.loads}+</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600">Loads Monthly</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">{stats.satisfaction}%</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">{stats.years}+</div>
              <div className="text-xs sm:text-sm md:text-base text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services-section" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="flex gap-3 sm:gap-4">
            <div className="text-2xl sm:text-3xl flex-shrink-0">✓</div>
            <div>
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">Load Finding & Booking</h3>
              <p className="text-sm sm:text-base text-gray-600">We negotiate the best rates and book profitable loads that fit your schedule</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="text-3xl">✓</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Route Planning</h3>
              <p className="text-gray-600">Strategic planning to maximize efficiency and reduce empty miles</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="text-3xl">✓</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Paperwork & Documentation</h3>
              <p className="text-gray-600">Complete handling of BOL, POD, and all required documentation</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="text-3xl">✓</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Billing & Invoicing</h3>
              <p className="text-gray-600">Timely invoicing and follow-up to ensure quick payment</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">Ready to Hit the Road?</h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8">Join hundreds of successful drivers partnering with Fleet Haul Transportation</p>
          <button onClick={() => navigate('/contact')} className="bg-white text-primary px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300 text-base sm:text-lg shadow-lg hover:shadow-xl">
            Contact Us Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
