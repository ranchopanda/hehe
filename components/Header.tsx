import React, { useState } from 'react';

const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const UserIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const CartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

interface HeaderProps {
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['Shop', 'Our Story', 'Recipes', 'Gifting', 'Contact'];

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[#1a472a] text-white text-center text-sm py-2 px-4">
        Free Shipping on All Orders Above ₹999
      </div>
      <div className="bg-white/90 backdrop-blur-lg shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex-1 md:flex-none">
              <a href="#" className="text-3xl font-bold text-[#2c5234] font-serif">
                Mahendiyan
              </a>
            </div>
            <nav className="hidden md:flex flex-1 justify-center items-center gap-8">
              {navLinks.map(link => (
                <a key={link} href="#" className="text-gray-600 hover:text-[#1a472a] transition-colors duration-300 font-medium">
                  {link}
                </a>
              ))}
            </nav>
            <div className="hidden md:flex items-center justify-end gap-6 flex-1 md:flex-none">
              <button className="text-gray-500 hover:text-[#1a472a]"><SearchIcon/></button>
              <button className="text-gray-500 hover:text-[#1a472a]"><UserIcon/></button>
              <button className="relative text-gray-500 hover:text-[#1a472a]">
                <CartIcon/>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                )}
              </button>
            </div>
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-[#1a472a]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white py-4">
            <nav className="flex flex-col items-center gap-4">
              {navLinks.map(link => (
                <a key={link} href="#" className="text-gray-600 hover:text-[#1a472a] transition-colors duration-300 font-medium">
                  {link}
                </a>
              ))}
              <div className="flex items-center gap-6 mt-4">
                <button className="text-gray-500 hover:text-[#1a472a]"><SearchIcon/></button>
                <button className="text-gray-500 hover:text-[#1a472a]"><UserIcon/></button>
                <button className="relative text-gray-500 hover:text-[#1a472a]">
                  <CartIcon/>
                   {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                  )}
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;