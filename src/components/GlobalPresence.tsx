import React from 'react';
import { MapPin, Building, Globe } from 'lucide-react';

const GlobalPresence = () => {
  const locations = [
    {
      type: "Headquarters",
      city: "Magelang",
      country: "Indonesia",
      icon: Building,
      description: "Main operations and production facility"
    },
    {
      type: "Branch Office",
      city: "Semarang",
      country: "Indonesia", 
      icon: Building,
      description: "Regional operations and logistics"
    },
    {
      type: "International Office",
      city: "Selangor",
      country: "Malaysia",
      icon: Globe,
      description: "Southeast Asian market operations"
    }
  ];

  const exportCountries = [
    { name: "Malaysia", flag: "🇲🇾", market: "Primary" },
    { name: "Singapore", flag: "🇸🇬", market: "Key" },
    { name: "South Korea", flag: "🇰🇷", market: "Growing" },
    { name: "Canada", flag: "🇨🇦", market: "Emerging" },
    { name: "Australia", flag: "🇦🇺", market: "Potential" }
  ];

  return (
    <section id="global" className="py-20 bg-gradient-to-b from-nira-green-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Global <span className="text-nira-green-600">Presence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connecting Indonesian organic products to markets worldwide under the "Golden Nira" brand
          </p>
        </div>

        {/* Office Locations */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Offices</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group">
                <div className="w-20 h-20 bg-gradient-to-r from-nira-green-500 to-nira-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <location.icon className="text-white" size={32} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{location.type}</h4>
                <p className="text-lg text-nira-green-600 font-semibold mb-4">
                  {location.city}, {location.country}
                </p>
                <p className="text-gray-600 text-sm">{location.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Export Markets */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Export Markets</h3>
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {exportCountries.map((country, index) => (
                <div key={index} className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 hover:from-nira-green-50 hover:to-nira-green-100 transition-all duration-300 group">
                  <div className="text-6xl mb-4">{country.flag}</div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{country.name}</h4>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    country.market === 'Primary' ? 'bg-nira-green-100 text-nira-green-700' :
                    country.market === 'Key' ? 'bg-blue-100 text-blue-700' :
                    country.market === 'Growing' ? 'bg-yellow-100 text-yellow-700' :
                    country.market === 'Emerging' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {country.market} Market
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Partners</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-nira-green-500 to-nira-green-600 text-white p-8 rounded-2xl">
              <MapPin size={32} className="mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Purworejo</h4>
              <p className="text-nira-green-100">Primary farmer cooperative partner</p>
            </div>
            <div className="bg-gradient-to-r from-nira-brown-500 to-nira-brown-600 text-white p-8 rounded-2xl">
              <MapPin size={32} className="mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">Kulon Progo</h4>
              <p className="text-nira-brown-100">Secondary production partner</p>
            </div>
          </div>
        </div>

        {/* Golden Nira Brand */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 lg:p-12 border border-yellow-200">
            <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-white font-bold text-2xl">GN</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Golden Nira</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our international brand representing the finest Indonesian organic coconut products, 
              recognized for quality and sustainability across global markets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalPresence;