import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import GlobalPresence from './components/GlobalPresence';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-dm-sans">
      <Header />
      <Hero />
      <About />
      <Products />
      <Services />
      <GlobalPresence />
      <News />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;