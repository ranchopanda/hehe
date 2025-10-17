import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

interface FeaturedProductsProps {
  onAddToCart: () => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOption, setSortOption] = useState('featured');
  const [priceRange, setPriceRange] = useState('all');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const processedProducts = useMemo(() => {
    let products = [...PRODUCTS];

    // Filter by category
    if (activeCategory !== 'All') {
      products = products.filter(p => p.category === activeCategory);
    }

    // Filter by price
    switch (priceRange) {
      case 'under-300':
        products = products.filter(p => (p.salePrice ?? p.price) < 300);
        break;
      case '300-600':
        products = products.filter(p => (p.salePrice ?? p.price) >= 300 && (p.salePrice ?? p.price) <= 600);
        break;
      case 'over-600':
        products = products.filter(p => (p.salePrice ?? p.price) > 600);
        break;
      default:
        // 'all' prices, no filter
        break;
    }

    // Sort products
    const sortedProducts = [...products]; // Create a new array to avoid mutating the filtered array directly
    switch (sortOption) {
      case 'price-asc':
        sortedProducts.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case 'price-desc':
        sortedProducts.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case 'name-asc':
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'featured':
      default:
        // No specific sort, use original order of filtered items
        break;
    }

    return sortedProducts;
  }, [activeCategory, sortOption, priceRange]);


  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif">Our Products</h2>
          <p className="mt-4 text-lg text-gray-600">Handcrafted with nature's finest ingredients.</p>
        </div>

        {/* Filters and Sorting Controls */}
        <div className="mb-12">
            {/* Category Filters */}
            <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-8">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 text-sm md:text-base font-medium rounded-full transition-colors duration-300 ${activeCategory === category ? 'bg-[#1a472a] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Price and Sort Dropdowns */}
            <div className="flex flex-col sm:flex-row justify-center sm:justify-end items-center gap-4">
                <div className="flex items-center gap-2">
                    <label htmlFor="price-range" className="text-sm font-medium text-gray-600">Price:</label>
                    <select
                        id="price-range"
                        value={priceRange}
                        onChange={(e) => setPriceRange(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 text-sm"
                    >
                        <option value="all">All</option>
                        <option value="under-300">Under ₹300</option>
                        <option value="300-600">₹300 - ₹600</option>
                        <option value="over-600">Over ₹600</option>
                    </select>
                </div>
                 <div className="flex items-center gap-2">
                    <label htmlFor="sort-by" className="text-sm font-medium text-gray-600">Sort by:</label>
                    <select
                        id="sort-by"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                        className="rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 text-sm"
                    >
                        <option value="featured">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="name-asc">Name: A to Z</option>
                        <option value="name-desc">Name: Z to A</option>
                    </select>
                </div>
            </div>
        </div>


        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {processedProducts.length > 0 ? (
            processedProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-semibold text-gray-700">No products found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your filters to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;