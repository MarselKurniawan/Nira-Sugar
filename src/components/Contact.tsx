import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, Instagram, Linkedin, Facebook } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      info: "export@niralestari.com",
      link: "mailto:export@niralestari.com"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "+62 812-3456-7890",
      link: "https://wa.me/6281234567890"
    },
    {
      icon: MapPin,
      title: "Head Office",
      info: "Magelang, Central Java, Indonesia",
      link: "#"
    }
  ];

  const socialLinks = [
    { icon: Instagram, name: "Instagram", link: "#", color: "bg-pink-500" },
    { icon: Linkedin, name: "LinkedIn", link: "#", color: "bg-blue-600" },
    { icon: Facebook, name: "Facebook", link: "#", color: "bg-blue-500" }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-nira-green-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Contact <span className="text-nira-green-600">Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your journey with premium organic coconut products? Get in touch with our export team.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nira-green-500 focus:border-transparent transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nira-green-500 focus:border-transparent transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nira-green-500 focus:border-transparent transition-all duration-300"
                  placeholder="Your company name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-nira-green-500 focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-nira-green-500 to-nira-green-600 text-white py-4 rounded-lg font-semibold flex items-center justify-center hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Send Message
                <Send size={20} className="ml-2" />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-nira-green-500 to-nira-green-600 text-white rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <p className="text-nira-green-100 mb-8 leading-relaxed">
                Our export team is ready to assist you with product inquiries, bulk orders, and partnership opportunities.
              </p>
              
              <div className="space-y-6">
                {contactInfo.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.link}
                    className="flex items-start p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                      <contact.icon className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{contact.title}</h4>
                      <p className="text-nira-green-100 group-hover:text-white transition-colors duration-300">
                        {contact.info}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Office Hours</h4>
              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">8:00 AM - 12:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium text-red-500">Closed</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                *All times are in Western Indonesian Time (WIB)
              </p>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-6">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className={`w-12 h-12 ${social.color} rounded-lg flex items-center justify-center hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300`}
                  >
                    <social.icon className="text-white" size={20} />
                  </a>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Stay connected for latest updates and product news
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;