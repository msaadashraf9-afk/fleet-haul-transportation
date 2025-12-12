import React from 'react';

const About = () => {
  return (
    <div>
      {/* About Hero */}
      <div className="bg-primary text-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">About Fleet Haul Transportation</h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl">Your Partner in Success on the Road</p>
        </div>
      </div>

      {/* Company Story */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Our Story</h2>
            <p className="text-sm sm:text-base text-gray-600 mb-4">
              Founded in 2015, Fleet Haul Transportation was born from firsthand experience in the trucking industry. 
              Our founders, former owner-operators themselves, understood the challenges drivers face daily.
            </p>
            <p className="text-gray-600 mb-4">
              We started with a simple mission: to help independent truckers focus on driving while we handle 
              the logistics, paperwork, and load finding. Today, we're proud to serve over 500 drivers nationwide.
            </p>
            <p className="text-gray-600">
              Our commitment to excellence, transparency, and driver success has made us one of the most trusted 
              dispatch services in the industry.
            </p>
          </div>
          
          <div className="bg-gray-200 h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden order-first lg:order-last">
            <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&h=600&fit=crop" alt="Truck fleet" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="bg-gray-100 py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Our Mission & Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-blue-50 transition-all duration-300 cursor-pointer">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🎯</div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">Our Mission</h3>
              <p className="text-sm sm:text-base text-gray-600">
                To empower truck drivers with professional dispatch services that maximize profitability 
                and minimize hassle, allowing them to focus on what they do best - driving.
              </p>
            </div>
            
            <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-blue-50 transition-all duration-300 cursor-pointer">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">💎</div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">Integrity</h3>
              <p className="text-sm sm:text-base text-gray-600">
                We operate with complete transparency, honesty, and fairness in all our dealings. 
                Your success is our success, and we never compromise on integrity.
              </p>
            </div>
            
            <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-blue-50 transition-all duration-300 cursor-pointer">
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🤝</div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">Partnership</h3>
              <p className="text-sm sm:text-base text-gray-600">
                We view every driver as a partner, not just a client. Your growth and success 
                are at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          <div className="text-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full mx-auto mb-3 sm:mb-4 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop" alt="John Davis" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">John Davis</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-1 sm:mb-2">Founder & CEO</p>
            <p className="text-xs sm:text-sm text-gray-500">20+ years in logistics</p>
          </div>
          
          <div className="text-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full mx-auto mb-3 sm:mb-4 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" alt="Sarah Martinez" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">Sarah Martinez</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-1 sm:mb-2">Head of Operations</p>
            <p className="text-xs sm:text-sm text-gray-500">15+ years dispatch experience</p>
          </div>
          
          <div className="text-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full mx-auto mb-3 sm:mb-4 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" alt="Mike Johnson" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">Mike Johnson</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-1 sm:mb-2">Senior Dispatcher</p>
            <p className="text-xs sm:text-sm text-gray-500">Former owner-operator</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-secondary text-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Why Drivers Choose Us</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-4">⭐</div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">98%</div>
              <p className="text-xs sm:text-sm md:text-base">Driver Satisfaction</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-4">📈</div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">25%</div>
              <p className="text-xs sm:text-sm md:text-base">Average Revenue Increase</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-4">🕐</div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">24/7</div>
              <p className="text-xs sm:text-sm md:text-base">Always Available</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-4">💰</div>
              <div className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">$2.5M+</div>
              <p className="text-xs sm:text-sm md:text-base">Paid Per Week</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
