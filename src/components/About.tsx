import React from 'react';
import { Award, Heart, Target, Users2 } from 'lucide-react';

const About = () => {
  const achievements = [
    { icon: Award, title: "Best Exporter Award", desc: "Recognition for excellence in organic exports" },
    { icon: Users2, title: "300+ Workers", desc: "Supporting local community employment" },
    { icon: Heart, title: "Fair Trade", desc: "Ensuring fair compensation for farmers" },
    { icon: Target, title: "Global Vision", desc: "Expanding organic products worldwide" }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            About <span className="text-nira-green-600">Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From a small women farmers' group to an international organic products company
          </p>
        </div>

        {/* Our Story */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
          <div className="animate-fade-in">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              PT Nira Lestari Internasional began as a cooperative of dedicated women farmers, united by a shared vision to bring Indonesia's finest organic coconut products to the world. Through determination and sustainable practices, we've grown from a local initiative to an international enterprise.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Today, we proudly employ over 300 local workers and maintain partnerships with farmers across Purworejo and Kulon Progo, ensuring that our growth benefits the entire community.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-nira-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-nira-green-800 mb-2">Founded</h4>
                <p className="text-nira-green-600">From Women's Cooperative</p>
              </div>
              <div className="bg-nira-brown-50 p-4 rounded-lg">
                <h4 className="font-semibold text-nira-brown-800 mb-2">Headquarters</h4>
                <p className="text-nira-brown-600">Magelang, Indonesia</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Women farmers working"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-gradient-to-br from-nira-green-50 to-nira-green-100 p-8 rounded-2xl">
            <div className="w-16 h-16 bg-nira-green-500 rounded-full flex items-center justify-center mb-6">
              <Target className="text-white" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To be the leading global supplier of premium organic coconut products, connecting Indonesian farmers to international markets while promoting sustainable agricultural practices and community empowerment.
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-nira-brown-50 to-nira-brown-100 p-8 rounded-2xl">
            <div className="w-16 h-16 bg-nira-brown-500 rounded-full flex items-center justify-center mb-6">
              <Heart className="text-white" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To support local farmers through fair trade practices, produce the highest quality organic products, and contribute to sustainable development while delivering exceptional value to our global customers.
            </p>
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Achievements & Awards</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-r from-nira-green-500 to-nira-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg">
                  <achievement.icon className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{achievement.title}</h4>
                <p className="text-gray-600 text-sm">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;