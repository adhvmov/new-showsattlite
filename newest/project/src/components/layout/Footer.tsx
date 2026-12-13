import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Satellite } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Satellite className="text-accent-400 mr-2" size={28} />
              <h3 className="text-xl font-bold text-white">TechVision</h3>
            </div>
            <p className="text-gray-400 mb-6">
              Your destination for premium TVs and electronics. Experience next-generation technology with expert guidance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent-400 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-400 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-400 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-400 transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-accent-400 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/deals" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Deals & Promotions
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Support & Service
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-accent-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-medium mb-5 text-white">Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/products?category=TV" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Televisions
                </Link>
              </li>
              <li>
                <Link to="/products?category=Audio" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Audio Systems
                </Link>
              </li>
              <li>
                <Link to="/products?category=HomeTheater" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Home Theater
                </Link>
              </li>
              <li>
                <Link to="/products?category=Accessories" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/brands" className="text-gray-400 hover:text-accent-400 transition-colors">
                  Shop by Brand
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="text-gray-400 hover:text-accent-400 transition-colors">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-medium mb-5 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-accent-400 mr-3 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400">
                  123 Tech Avenue, Suite 200<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="text-accent-400 mr-3 flex-shrink-0" size={18} />
                <a href="tel:+18001234567" className="text-gray-400 hover:text-accent-400 transition-colors">
                  (800) 123-4567
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="text-accent-400 mr-3 flex-shrink-0" size={18} />
                <a href="mailto:info@techvision.com" className="text-gray-400 hover:text-accent-400 transition-colors">
                  info@techvision.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-8 pb-6 mb-8">
          <div className="max-w-xl mx-auto text-center">
            <h4 className="text-xl font-medium mb-3 text-white">Subscribe to Our Newsletter</h4>
            <p className="text-gray-400 mb-6">
              Stay updated with our latest products, deals, and tech news.
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-white"
                required
              />
              <button
                type="submit"
                className="btn btn-accent py-3 px-6 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-gray-800 pt-8 text-center md:flex md:justify-between md:text-left">
          <p className="text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} TechVision. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
            <Link to="/privacy" className="text-gray-500 hover:text-accent-400 transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-500 hover:text-accent-400 transition-colors text-sm">
              Terms of Service
            </Link>
            <Link to="/shipping" className="text-gray-500 hover:text-accent-400 transition-colors text-sm">
              Shipping Policy
            </Link>
            <Link to="/faq" className="text-gray-500 hover:text-accent-400 transition-colors text-sm">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;