import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import FeaturedProducts from './components/FeaturedProducts';
import CategoryShowcase from './components/CategoryShowcase';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [cartCount, setCartCount] = useState(3); // Initialized to 3 to match original UI

  const handleAddToCart = () => {
    setCartCount(prevCount => prevCount + 1);
  };

  return (
    <div className="bg-[#fdfcf8] text-gray-800">
      <Header cartCount={cartCount} />
      <main>
        <Hero />
        <ValueProps />
        <FeaturedProducts onAddToCart={handleAddToCart} />
        <CategoryShowcase />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;