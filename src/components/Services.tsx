import React from 'react';
import { Leaf, Users, Award, Package, Handshake, Shield } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Package,
      title: "Maklon Services",
      description: "Custom manufacturing and private labeling for organic coconut products. We provide end-to-end solutions from product development to packaging.",
      features: ["Custom Formulation", "Private Labeling", "Quality Assurance", "Flexible MOQ"]
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Our commitment to environmental and social responsibility through sustainable farming practices and community development.",
      features: ["Organic Farming", "Zero Waste Production", "Carbon Footprint Reduction", "Biodiversity Protection"]
    },
    {
      icon: Shield,
      title: "Certifications",
      description: "Comprehensive quality assurance and international certifications ensuring product safety and organic integrity.",
      features: ["HACCP Certified", "Organic SNI", "EU Organic (In Process)", "USDA Organic (In Progress)"]
    }
  ];

  const sustainabilityPoints = [
    {
      icon: Handshake,
      title: "Fair Cooperative System",
      desc: "Ensuring fair profit sharing with local farmers and producers"
    },
    {
      icon: Users,
      title: "Community-Based Production",
      desc: "Supporting 300+ local workers and their families"
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      desc: "Chemical-free organic processes that protect our environment"
    }
  ];

  const certifications = [
    { name: "HACCP", status: "Certified", color: "green" },
    { name: "Organic SNI", status: "Certified", color: "green" },
    { name: "EU Organic", status: "Audit May 2025", color: "yellow" },
    { name: "USDA Organic", status: "In Progress", color: "blue" }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-nira-green-600">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions for sustainable organic products and responsible business practices
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-nira-green-500 to-nira-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <div className="w-2 h-2 bg-nira-green-500 rounded-full mr-3"></div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sustainability Detail */}
        <div className="bg-gradient-to-r from-nira-green-50 to-nira-green-100 rounded-2xl p-8 lg:p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Sustainability Commitment</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We believe in creating value that extends beyond profit, focusing on people and planet alongside performance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {sustainabilityPoints.map((point, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <point.icon className="text-nira-green-600" size={32} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{point.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Quality Certifications</h3>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Our certifications ensure the highest standards of quality, safety, and organic integrity for global buyers.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-r from-nira-green-500 to-nira-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-white" size={24} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h4>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                  cert.color === 'green' ? 'bg-green-100 text-green-700' :
                  cert.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {cert.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;