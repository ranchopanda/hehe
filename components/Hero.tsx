
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] bg-cover bg-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/farm/1600/900')" }}>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 font-serif leading-tight">
          Purity From Our Farm to Your Family
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8">
          Experience the authentic taste of nature with our range of organic and traditionally made agro products.
        </p>
        <button className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 text-lg shadow-lg">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
