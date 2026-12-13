import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Satellite, User, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
          ? 'bg-white shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <Satellite 
              className={`mr-2 ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'text-primary-600' 
                  : 'text-white'
              }`} 
              size={28} 
            />
            <span 
              className={`text-xl font-bold ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'text-gray-900' 
                  : 'text-white'
              }`}
            >
              TechVision
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'Products', 'Deals', 'Support'].map((item) => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className={`font-medium transition-colors ${
                  isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                    ? 'text-gray-700 hover:text-primary-600' 
                    : 'text-white hover:text-accent-300'
                }`}
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`p-2 rounded-full transition-colors ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <Link
              to="/favorites"
              className={`p-2 rounded-full transition-colors hidden sm:flex ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Favorites"
            >
              <Heart size={20} />
            </Link>

            <Link
              to="/account"
              className={`p-2 rounded-full transition-colors hidden sm:flex ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Account"
            >
              <User size={20} />
            </Link>

            <Link
              to="/cart"
              className={`p-2 rounded-full transition-colors relative ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Shopping Cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-full md:hidden transition-colors ${
                isScrolled || !location.pathname.startsWith('/') || location.pathname !== '/' 
                  ? 'hover:bg-gray-100 text-gray-700' 
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {isSearchOpen && (
          <div className="mt-4 pb-4 animate-fade-in">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full py-2 pl-10 pr-4 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>
        )}
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-900/95 z-40 pt-20 animate-fade-in">
          <div className="container-custom py-8">
            <nav className="flex flex-col space-y-6 text-center">
              <Link to="/" className="text-white text-xl hover:text-accent-300 py-2">
                Home
              </Link>
              <Link to="/products" className="text-white text-xl hover:text-accent-300 py-2">
                Products
              </Link>
              <Link to="/deals" className="text-white text-xl hover:text-accent-300 py-2">
                Deals
              </Link>
              <Link to="/support" className="text-white text-xl hover:text-accent-300 py-2">
                Support
              </Link>
              <Link to="/account" className="text-white text-xl hover:text-accent-300 py-2">
                My Account
              </Link>
              <Link to="/favorites" className="text-white text-xl hover:text-accent-300 py-2">
                Favorites
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;