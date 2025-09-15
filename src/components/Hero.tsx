import React from 'react';
import { ArrowRight, Leaf, Globe, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-nira-green-50 via-white to-nira-brown-50 flex items-center pt-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center bg-nira-green-100 text-nira-green-700 px-4 py-2 rounded-full mb-6">
              <Leaf size={16} className="mr-2" />
              <span className="text-sm font-medium">Organic • Sustainable • Global</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              From Farmers' Hands
              <span className="text-nira-green-600 block">to the World</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Premium organic coconut sugar and natural products, connecting Indonesian farmers to global markets with sustainable practices and fair trade principles.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-nira-green-600 mb-1">300+</div>
                <div className="text-sm text-gray-600">Local Workers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-nira-green-600 mb-1">5+</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-nira-green-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Organic</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-nira-green-500 to-nira-green-600 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
                Explore Our Products
                <ArrowRight size={20} className="ml-2" />
              </button>
              <button className="border-2 border-nira-green-500 text-nira-green-600 px-8 py-4 rounded-full font-semibold hover:bg-nira-green-50 transition-all duration-300">
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/6994820/pexels-photo-6994820.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Coconut farmer harvesting"
                className="rounded-2xl shadow-2xl w-full"
              />
              
              {/* Floating Cards */}
              <div className="absolute -left-6 top-1/2 bg-white p-4 rounded-lg shadow-lg animate-bounce-gentle">
                <Globe className="text-nira-green-500 mb-2" size={24} />
                <p className="text-sm font-semibold text-gray-800">Global Export</p>
                <p className="text-xs text-gray-500">5+ Countries</p>
              </div>
              
              <div className="absolute -right-6 bottom-12 bg-white p-4 rounded-lg shadow-lg animate-bounce-gentle" style={{animationDelay: '0.5s'}}>
                <Users className="text-nira-green-500 mb-2" size={24} />
                <p className="text-sm font-semibold text-gray-800">Community</p>
                <p className="text-xs text-gray-500">300+ Workers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;