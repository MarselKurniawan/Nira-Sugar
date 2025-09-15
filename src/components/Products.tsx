import React from 'react';
import { Star, Award, Leaf } from 'lucide-react';

const Products = () => {
  const products = [
    {
      name: "Organic Coconut Sugar Powder",
      variants: ["Blossom", "Dark"],
      image: "https://images.pexels.com/photos/8844325/pexels-photo-8844325.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Low Glycemic Index", "Vegan Friendly", "100% Natural"],
      certifications: ["HACCP", "Organic SNI"]
    },
    {
      name: "Organic Molded Coconut Sugar",
      variants: ["Traditional Block"],
      image: "https://images.pexels.com/photos/8844294/pexels-photo-8844294.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Unrefined", "Rich Minerals", "Sustainable"],
      certifications: ["HACCP", "Organic SNI"]
    },
    {
      name: "Gendhis Coconut Crystal Sugar",
      variants: ["Premium Crystal"],
      image: "https://images.pexels.com/photos/5946687/pexels-photo-5946687.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Crystal Clear", "Pure Taste", "Premium Quality"],
      certifications: ["HACCP", "Organic SNI"]
    },
    {
      name: "Wedang Rempah",
      variants: ["Traditional Blend"],
      image: "https://images.pexels.com/photos/8844321/pexels-photo-8844321.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Herbal Blend", "Warming", "Traditional Recipe"],
      certifications: ["HACCP"]
    },
    {
      name: "Seduh Organik",
      variants: ["Organic Instant"],
      image: "https://images.pexels.com/photos/8844323/pexels-photo-8844323.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Instant Preparation", "Organic", "Natural Flavor"],
      certifications: ["HACCP", "Organic SNI"]
    },
    {
      name: "Veganectar",
      variants: ["Premium Syrup"],
      image: "https://images.pexels.com/photos/8844322/pexels-photo-8844322.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Liquid Form", "Vegan", "Multipurpose"],
      certifications: ["HACCP", "Organic SNI"]
    }
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-nira-green-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-nira-green-600">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Premium organic coconut products crafted with traditional methods and modern quality standards
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-nira-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Organic
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                
                {/* Variants */}
                <div className="mb-4">
                  {product.variants.map((variant, vIndex) => (
                    <span key={vIndex} className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs mr-2 mb-2">
                      {variant}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="mb-4">
                  {product.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center mb-2">
                      <Leaf size={14} className="text-nira-green-500 mr-2" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.certifications.map((cert, cIndex) => (
                    <div key={cIndex} className="flex items-center bg-nira-green-100 text-nira-green-700 px-2 py-1 rounded text-xs">
                      <Award size={12} className="mr-1" />
                      {cert}
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-nira-green-500 to-nira-green-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Interested in bulk orders or custom packaging?</p>
          <button className="bg-gradient-to-r from-nira-green-500 to-nira-green-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300">
            Request Quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;