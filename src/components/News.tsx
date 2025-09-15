import React from 'react';
import { Calendar, ArrowRight, Leaf, Heart, TrendingUp } from 'lucide-react';

const News = () => {
  const articles = [
    {
      category: "Health",
      title: "The Health Benefits of Organic Coconut Sugar",
      excerpt: "Discover why organic coconut sugar is becoming the preferred natural sweetener for health-conscious consumers worldwide.",
      date: "March 15, 2024",
      image: "https://images.pexels.com/photos/8844325/pexels-photo-8844325.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: Heart
    },
    {
      category: "Industry",
      title: "Global Trends in Natural Sweeteners Market",
      excerpt: "The natural sweeteners market is experiencing unprecedented growth as consumers shift towards healthier alternatives.",
      date: "March 10, 2024",
      image: "https://images.pexels.com/photos/5946687/pexels-photo-5946687.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: TrendingUp
    },
    {
      category: "Community",
      title: "Empowering Women Farmers in Rural Indonesia",
      excerpt: "Our cooperative program continues to support women farmers, creating sustainable livelihoods and community development.",
      date: "March 5, 2024",
      image: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=600",
      icon: Leaf
    }
  ];

  const healthTips = [
    "Replace refined sugar with coconut sugar in your morning coffee",
    "Use coconut sugar in baking for natural sweetness",
    "Add coconut sugar to smoothies for energy boost",
    "Try our Wedang Rempah for natural immunity support"
  ];

  return (
    <section id="news" className="py-20 bg-gradient-to-b from-white to-nira-green-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            News & <span className="text-nira-green-600">Updates</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed about organic coconut products, health benefits, and our community impact
          </p>
        </div>

        {/* Featured Articles */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {articles.map((article, index) => (
            <article key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-nira-green-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                    <article.icon size={12} className="mr-1" />
                    {article.category}
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar size={14} className="mr-2" />
                  {article.date}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-nira-green-600 transition-colors duration-300">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>
                
                <button className="flex items-center text-nira-green-600 font-medium hover:text-nira-green-700 transition-colors duration-300">
                  Read More
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>

      

        {/* Newsletter Signup */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-nira-green-500 to-nira-green-600 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Stay Updated</h3>
            <p className="text-nira-green-100 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest updates on organic products, health tips, and community stories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 bg-white/90 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-nira-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;