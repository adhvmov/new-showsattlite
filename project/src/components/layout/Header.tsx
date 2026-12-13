import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Menu, X, ShoppingCart, Tv, Search } from 'lucide-react';

const Header: React.FC = () => {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Tv className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-800">ShowSatellite</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
            <Link to="/products" className="text-gray-600 hover:text-blue-600 font-medium">Products</Link>
            <Link to="/products?brand=jvc" className="text-gray-600 hover:text-blue-600 font-medium">JVC TVs</Link>
            <Link to="/products?brand=magic" className="text-gray-600 hover:text-blue-600 font-medium">Magic TVs</Link>
          </nav>
          
          {/* Search and Cart */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center relative">
              <input
                type="text"
                placeholder="Search for TVs..."
                className="pl-10 pr-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            </div>
            
            <Link to="/checkout" className="relative">
              <ShoppingCart className="h-6 w-6 text-gray-700 hover:text-blue-600" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
            
            {/* Mobile menu button */}
            <button 
              onClick={toggleMenu} 
              className="md:hidden text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 bg-white">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <Link 
                to="/products?brand=jvc" 
                className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                JVC TVs
              </Link>
              <Link 
                to="/products?brand=magic" 
                className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Magic TVs
              </Link>
              <div className="px-4">
                <input
                  type="text"
                  placeholder="Search for TVs..."
                  className="w-full pl-10 pr-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute left-7 mt-3 text-gray-400 h-4 w-4" />
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;