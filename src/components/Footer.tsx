import React from 'react';
import { Leaf, Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'Global Presence', href: '#global' },
  ];

  const products = [
    'Coconut Sugar Powder',
    'Molded Coconut Sugar',
    'Gendhis Crystal Sugar',
    'Wedang Rempah',
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-nira-green-500 to-nira-green-600 rounded-full flex items-center justify-center">
                <Leaf className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">PT Nira Lestari</h3>
                <p className="text-nira-green-400">International</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed max-w-lg">
              From farmers' hands to the world - we are committed to delivering premium organic coconut products 
              while supporting sustainable agriculture and empowering local communities.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail size={18} className="text-nira-green-400 mr-3" />
                <span className="text-gray-300">export@niralestari.com</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="text-nira-green-400 mr-3" />
                <span className="text-gray-300">+62 812-3456-7890</span>
              </div>
              <div className="flex items-center">
                <MapPin size={18} className="text-nira-green-400 mr-3" />
                <span className="text-gray-300">Magelang, Central Java, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-nira-green-400 transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xl font-bold mb-6">Products</h4>
            <ul className="space-y-3">
              {products.map((product, index) => (
                <li key={index}>
                  <span className="text-gray-300 hover:text-nira-green-400 transition-colors duration-300 cursor-pointer">
                    {product}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media & Certifications */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="flex items-center space-x-6 mb-6 lg:mb-0">
              <span className="text-gray-300">Follow Us:</span>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors duration-300">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <span className="bg-nira-green-600 px-3 py-1 rounded-full">HACCP</span>
              <span className="bg-nira-green-600 px-3 py-1 rounded-full">Organic SNI</span>
              <span className="bg-yellow-600 px-3 py-1 rounded-full">EU Organic</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Nira Sugar. All rights reserved. Developed by <span className="text-nira-green-400 font-medium">Ochin</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;