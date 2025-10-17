import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

const ShoppingBagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);


const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const handleAddToCartClick = () => {
    onAddToCart();
    alert(`${product.name} has been added to your cart!`);
  };

  return (
    <div className="bg-white rounded-lg overflow-hidden group transition-shadow duration-300 hover:shadow-xl">
      <div className="relative">
        <img className="w-full h-48 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-105" src={product.imageUrl} alt={product.name} />
        {product.salePrice && (
            <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">SALE</span>
        )}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={handleAddToCartClick}
            className="bg-white text-[#1a472a] rounded-full p-3 transform-gpu transition-transform group-hover:scale-110 hover:bg-gray-100"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBagIcon />
          </button>
        </div>
      </div>
      <div className="p-4 text-center">
        <p className="text-sm text-gray-500 mb-1">{product.category}</p>
        <h4 className="font-semibold text-gray-800 truncate">{product.name}</h4>
        <div className="flex justify-center items-baseline gap-2 mt-2">
            {product.salePrice ? (
                <>
                    <p className="text-lg font-bold text-red-600">₹{product.salePrice}</p>
                    <p className="text-md text-gray-400 line-through">₹{product.price}</p>
                </>
            ) : (
                <p className="text-lg font-bold text-gray-800">₹{product.price}</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;