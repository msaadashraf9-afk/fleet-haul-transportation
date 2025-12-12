import React from 'react';

const News = () => {
  const newsArticles = [
    {
      id: 1,
      title: "New Freight Rates Show Promising Trends for Q1 2025",
      date: "December 10, 2025",
      category: "Industry News",
      excerpt: "Freight rates are showing positive momentum heading into the new year, with analysts predicting a strong Q1 for owner-operators and fleet owners.",
      image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Fleet Haul Transportation Expands to 500+ Active Drivers",
      date: "December 5, 2025",
      category: "Company Update",
      excerpt: "We're proud to announce that we've surpassed 500 active drivers on our platform. Thank you for your continued trust in our services.",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "ELD Mandate Updates: What You Need to Know",
      date: "November 28, 2025",
      category: "Regulations",
      excerpt: "Stay informed about the latest ELD requirements and how they affect your operations. Our team breaks down the key changes.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Winter Weather Driving Tips for Truckers",
      date: "November 20, 2025",
      category: "Safety",
      excerpt: "Prepare for winter driving conditions with our comprehensive safety guide. Learn best practices for handling ice, snow, and reduced visibility.",
      image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=600&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Fuel Prices Expected to Stabilize in Early 2026",
      date: "November 15, 2025",
      category: "Industry News",
      excerpt: "Economic forecasts suggest diesel prices may stabilize, potentially improving profit margins for owner-operators.",
      image: "https://images.unsplash.com/photo-1628745277413-d8c22e1c22d8?w=600&h=400&fit=crop"
    },
    {
      id: 6,
      title: "New Partnership Brings Exclusive Lanes to Our Drivers",
      date: "November 1, 2025",
      category: "Company Update",
      excerpt: "We've partnered with major shippers to provide our drivers with exclusive access to premium freight lanes and consistent backhauls.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div>
      {/* News Hero */}
      <div className="bg-primary text-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">Latest News & Updates</h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl">Stay informed with industry insights and company news</p>
        </div>
      </div>

      {/* Featured Article */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg overflow-hidden shadow-xl">
          <div className="p-6 sm:p-8 md:p-10 lg:p-12">
            <span className="bg-white text-primary px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold">
              FEATURED
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mt-3 sm:mt-4 mb-3 sm:mb-4">
              New Freight Rates Show Promising Trends for Q1 2025
            </h2>
            <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-6 opacity-90">
              Freight rates are showing positive momentum heading into the new year. Industry analysts 
              predict strong demand and improved rates, particularly in the reefer and flatbed sectors. 
              This is great news for owner-operators looking to maximize their earnings.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span>📅 December 10, 2025</span>
              <span>•</span>
              <span>📂 Industry News</span>
              <span>•</span>
              <span>⏱️ 5 min read</span>
            </div>
          </div>
        </div>
      </div>

      {/* News Categories */}
      <div className="bg-gray-100 py-6 sm:py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            <button className="bg-primary text-white px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full hover:bg-secondary transition text-xs sm:text-sm md:text-base">
              All News
            </button>
            <button className="bg-white text-gray-700 px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full hover:bg-gray-200 transition text-xs sm:text-sm md:text-base">
              Industry News
            </button>
            <button className="bg-white text-gray-700 px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full hover:bg-gray-200 transition text-xs sm:text-sm md:text-base">
              Company Updates
            </button>
            <button className="bg-white text-gray-700 px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full hover:bg-gray-200 transition text-xs sm:text-sm md:text-base">
              Regulations
            </button>
            <button className="bg-white text-gray-700 px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full hover:bg-gray-200 transition text-xs sm:text-sm md:text-base">
              Safety Tips
            </button>
          </div>
        </div>
      </div>

      {/* News Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {newsArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary">
              <div className="overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-40 sm:h-48 object-cover hover:scale-110 transition-transform duration-300" />
              </div>
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                  <span className="bg-primary text-white text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-gray-500 text-xs sm:text-sm">{article.date}</span>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 hover:text-primary transition cursor-pointer">
                  {article.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{article.excerpt}</p>
                <a href="#" className="text-primary font-semibold hover:text-secondary transition inline-flex items-center gap-2 group">
                  Read More <span className="group-hover:translate-x-2 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-secondary text-white py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8">
              Get the latest industry news, tips, and exclusive offers delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email address"
                className="px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white flex-grow max-w-md text-sm sm:text-base"
              />
              <button className="bg-white text-secondary px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-sm sm:text-base">
                Subscribe
              </button>
            </div>
            <p className="text-sm mt-4 opacity-90">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Industry Resources */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 lg:mb-12">Helpful Resources</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <a href="#" className="bg-white p-4 sm:p-6 rounded-lg shadow hover:shadow-lg transition text-center">
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">📚</div>
            <h3 className="text-sm sm:text-base font-bold mb-1 sm:mb-2">Driver Guides</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Comprehensive resources for truckers</p>
          </a>
          
          <a href="#" className="bg-white p-4 sm:p-6 rounded-lg shadow hover:shadow-lg transition text-center">
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🎓</div>
            <h3 className="text-sm sm:text-base font-bold mb-1 sm:mb-2">Training Materials</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Educational content and webinars</p>
          </a>
          
          <a href="#" className="bg-white p-4 sm:p-6 rounded-lg shadow hover:shadow-lg transition text-center">
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">📊</div>
            <h3 className="text-sm sm:text-base font-bold mb-1 sm:mb-2">Market Reports</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Industry trends and analytics</p>
          </a>
          
          <a href="#" className="bg-white p-4 sm:p-6 rounded-lg shadow hover:shadow-lg transition text-center">
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">💡</div>
            <h3 className="text-sm sm:text-base font-bold mb-1 sm:mb-2">Tips & Tricks</h3>
            <p className="text-gray-600 text-xs sm:text-sm">Expert advice for maximizing profits</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default News;
