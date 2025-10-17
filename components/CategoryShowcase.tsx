import React from 'react';
import { CATEGORIES } from '../constants';

const CategoryShowcase: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">Shop by Category</h2>
          <p className="mt-4 text-lg text-gray-600">Explore our curated range of natural products.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {CATEGORIES.map((category) => (
            <div key={category.id} className="relative rounded-lg overflow-hidden h-64 group">
              <img src={category.imageUrl} alt={category.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold font-serif">{category.name}</h3>
              </div>
              <a href="#" className="absolute inset-0" aria-label={`Shop ${category.name}`}></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;