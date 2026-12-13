import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Tv, ThumbsUp, Truck } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import { fetchProducts } from '../utils/api';
import { Product } from '../types/product';

const HomePage: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts();
        setFeaturedProducts(products.filter(p => p.featured).slice(0, 4));
        setNewArrivals(products.slice(0, 8));
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Experience Entertainment Like Never Before
            </h1>
            <p className="text-lg md:text-xl mb-8">
              ShowSatellite brings you the best selection of JVC and Magic TVs with cutting-edge technology and premium quality.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/products" className="bg-white text-blue-600 hover:bg-gray-100 font-medium py-3 px-6 rounded-md shadow-md transition-colors">
                Shop All TVs
              </Link>
              <Link to="/products?brand=jvc" className="bg-transparent border-2 border-white hover:bg-white/10 font-medium py-3 px-6 rounded-md transition-colors">
                Explore JVC Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Premium TV Brands</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover why our customers love JVC and Magic TVs for their superior quality and innovative features.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* JVC */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                <Tv size={28} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3">JVC</h3>
              <p className="text-gray-600 text-center mb-6">
                JVC TVs are known for their exceptional picture quality, vibrant colors, and durability. Experience cinema-quality entertainment in your home.
              </p>
              <Link to="/products?brand=jvc" className="block text-center text-blue-600 hover:text-blue-800 font-medium">
                <span className="flex items-center justify-center">
                  View JVC Collection <ArrowRight size={16} className="ml-1" />
                </span>
              </Link>
            </div>

            {/* Magic */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                <Tv size={28} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Magic</h3>
              <p className="text-gray-600 text-center mb-6">
                Magic TVs deliver cutting-edge technology with smart features, stunning 4K resolution, and an immersive viewing experience at competitive prices.
              </p>
              <Link to="/products?brand=magic" className="block text-center text-blue-600 hover:text-blue-800 font-medium">
                <span className="flex items-center justify-center">
                  View Magic Collection <ArrowRight size={16} className="ml-1" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Featured TVs</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} loading={loading} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose ShowSatellite</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best television shopping experience with quality products and exceptional service.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Quality Products */}
            <div className="text-center p-6">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                <Tv size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Products</h3>
              <p className="text-gray-600">
                We only offer televisions from trusted brands known for their reliability, picture quality, and innovative features.
              </p>
            </div>

            {/* Customer Satisfaction */}
            <div className="text-center p-6">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                <ThumbsUp size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Customer Satisfaction</h3>
              <p className="text-gray-600">
                Our team is dedicated to ensuring you find the perfect TV to meet your needs and budget, with expert advice available.
              </p>
            </div>

            {/* Fast Delivery */}
            <div className="text-center p-6">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                <Truck size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
              <p className="text-gray-600">
                Choose between convenient home delivery or in-store pickup options to get your new TV quickly and safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">New Arrivals</h2>
            <Link to="/products?sort=newest" className="text-blue-600 hover:text-blue-800 font-medium flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          <ProductGrid products={newArrivals} loading={loading} />
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Upgrade Your Entertainment?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Explore our collection of premium TVs and transform your viewing experience today.
          </p>
          <Link to="/products" className="bg-white text-blue-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-md shadow-md inline-block transition-colors">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;