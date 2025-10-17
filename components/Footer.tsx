
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a472a] text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Section */}
          <div>
            <h4 className="text-2xl font-bold text-white mb-4 font-serif">Mahendiyan</h4>
            <p className="text-gray-400">
              Bringing you the purest products, straight from the heart of nature. We believe in tradition, quality, and your well-being.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h5 className="text-lg font-semibold text-white mb-4">Quick Links</h5>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shop All</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          {/* Customer Service */}
          <div>
            <h5 className="text-lg font-semibold text-white mb-4">Customer Service</h5>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h5 className="text-lg font-semibold text-white mb-4">Join Our Family</h5>
            <p className="text-gray-400 mb-4">Get exclusive offers, recipes, and news delivered to your inbox.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full rounded-l-md px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-r-md transition-colors">
                Sign Up
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Mahendiyan Agro Foods. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
