import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Open email client with pre-filled contact form data
    const subject = encodeURIComponent(`Contact Form: Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone || 'Not provided'}\n\n` +
      `Message:\n${formData.message}`
    );
    
    window.location.href = `mailto:Tdispatch93@gmail.com?subject=${subject}&body=${body}`;
    
    // Reset form after a short delay
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      alert('📧 Opening your email client to send the message...');
    }, 100);
  };

  return (
    <div>
      {/* Contact Hero */}
      <div className="bg-primary text-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">Contact Us</h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl">Get in touch with our team - We're here 24/7</p>
        </div>
      </div>

      {/* Contact Info & Form */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Get In Touch</h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
              Have questions? We're here to help! Reach out to us through any of the channels below 
              or fill out the contact form.
            </p>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="text-2xl sm:text-3xl text-primary flex-shrink-0">📞</div>
                <div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">Phone</h3>
                  <p className="text-sm sm:text-base text-gray-600">Main: +1 (401) 285-0131</p>
                  <p className="text-sm sm:text-base text-gray-600">WhatsApp: +1 (401) 285-0131</p>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1">Available 24/7</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl text-primary">✉️</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Email</h3>
                  <p className="text-gray-600">Tdispatch93@gmail.com</p>
                  <p className="text-sm text-gray-500 mt-1">Response within 2 hours</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl text-primary">📍</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Office Address</h3>
                  <p className="text-gray-600">123 Logistics Way, Suite 400</p>
                  <p className="text-gray-600">Chicago, IL 60601</p>
                  <p className="text-sm text-gray-500 mt-1">Monday - Friday: 8AM - 6PM CST</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="text-3xl text-primary">💬</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Live Chat</h3>
                  <p className="text-gray-600">Available on our website</p>
                  <p className="text-sm text-gray-500 mt-1">24/7 Support</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6 sm:mt-8">
              <h3 className="text-base sm:text-lg md:text-xl font-bold mb-3 sm:mb-4">Follow Us</h3>
              <div className="flex gap-3 sm:gap-4">
                {/* Facebook */}
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-12 sm:h-12 bg-[#1877F2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg" title="Facebook">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                
                {/* Gmail */}
                <a href="mailto:Tdispatch93@gmail.com" className="w-10 h-10 sm:w-12 sm:h-12 bg-[#EA4335] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg" title="Email: Tdispatch93@gmail.com">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                  </svg>
                </a>
                
                {/* LinkedIn */}
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0A66C2] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg" title="LinkedIn">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                
                {/* WhatsApp */}
                <a href="https://wa.me/14012850131" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-12 sm:h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg" title="WhatsApp: +1 (401) 285-0131">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-5 sm:p-6 md:p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Send Us A Message</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base" htmlFor="name">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2" htmlFor="email">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="(555) 123-4567"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2" htmlFor="message">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary text-white py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-secondary transition duration-300 text-sm sm:text-base"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8">Visit Our Office</h2>
          <div className="bg-gray-300 h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=600&fit=crop" alt="Location map" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq-section" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          <div className="bg-white p-4 sm:p-6 rounded-lg shadow hover:shadow-xl hover:border-l-4 hover:border-primary transition-all duration-300 cursor-pointer hover:bg-gray-50">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 hover:text-primary transition-colors">What are your dispatch fees?</h3>
            <p className="text-sm sm:text-base text-gray-600">
              Our standard dispatch fee is 5-7% of the gross load revenue. We offer volume discounts 
              for fleet owners and long-term contracts.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl hover:border-l-4 hover:border-primary transition-all duration-300 cursor-pointer hover:bg-gray-50">
            <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors">Do you offer 24/7 support?</h3>
            <p className="text-gray-600">
              Yes! We have dispatch staff available around the clock, every day of the year. You'll 
              never be without support when you need it.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl hover:border-l-4 hover:border-primary transition-all duration-300 cursor-pointer hover:bg-gray-50">
            <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors">What equipment types do you dispatch?</h3>
            <p className="text-gray-600">
              We dispatch dry vans, reefers, flatbeds, step decks, power only, and specialized equipment. 
              Whatever you haul, we can find loads for you.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl hover:border-l-4 hover:border-primary transition-all duration-300 cursor-pointer hover:bg-gray-50">
            <h3 className="text-xl font-bold mb-2 hover:text-primary transition-colors">How quickly can I get started?</h3>
            <p className="text-gray-600">
              Once you contact us and provide the necessary documentation, we can have you up and running 
              within 24-48 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
