import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Plus, ArrowRight } from 'lucide-react';
import { products } from '../../data/productData';
import { useCart } from '../../context/CartContext';
import ProductImageCarousel from '../product/ProductImageCarousel';

const ProductShowcase: React.FC = () => {
  const { addToCart } = useCart();
  const bestSellers = products.filter(product => product.isBestSeller);

  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Best Sellers</h2>
            <p className="text-gray-600 mt-2">Our most popular products based on customer choices</p>
          </div>
          <Link to="/products" className="hidden sm:flex items-center text-primary-600 hover:text-primary-700 font-medium">
            View All Products <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <div 
              key={product.id} 
              className="product-card card group overflow-hidden hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative">
                <ProductImageCarousel images={product.images} />
                
                {/* Product Labels */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  {product.discountPrice && (
                    <span className="bg-accent-500 text-white text-xs font-bold uppercase px-2 py-1 rounded">
                      Sale
                    </span>
                  )}
                  {product.isNew && (
                    <span className="bg-primary-500 text-white text-xs font-bold uppercase px-2 py-1 rounded">
                      New
                    </span>
                  )}
                </div>
                
                {/* Quick Actions */}
                <div className="quick-actions absolute top-4 right-4 z-10 opacity-0 transition-opacity duration-300">
                  <button 
                    className="flex items-center justify-center bg-white rounded-full h-10 w-10 shadow-md mb-2 hover:bg-primary-50 transition-colors"
                    aria-label="Add to cart"
                    onClick={() => addToCart(product, 1, product.sizes[0].size)}
                  >
                    <ShoppingCart size={18} className="text-primary-600" />
                  </button>
                </div>
              </div>

              <div className="p-4">
                {/* Brand */}
                <span className="text-sm text-gray-500 mb-1 block">{product.brand}</span>
                
                {/* Product Title */}
                <Link to={`/product/${product.id}`} className="block">
                  <h3 className="font-medium text-gray-900 hover:text-primary-600 transition-colors mb-2 leading-tight">
                    {product.name}
                  </h3>
                </Link>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center mr-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(product.rating) ? "text-accent-500 fill-accent-500" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({product.reviewCount})</span>
                </div>
                
                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {product.discountPrice ? (
                      <>
                        <span className="text-lg font-bold text-gray-900 mr-2">${product.discountPrice}</span>
                        <span className="text-sm text-gray-500 line-through">${product.price}</span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-gray-900">${product.price}</span>
                    )}
                  </div>
                  
                  <button
                    className="flex items-center justify-center bg-primary-100 rounded-full h-9 w-9 hover:bg-primary-200 transition-colors"
                    aria-label="Quick add"
                    onClick={() => addToCart(product, 1, product.sizes[0].size)}
                  >
                    <Plus size={18} className="text-primary-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10 sm:hidden">
          <Link 
            to="/products" 
            className="btn btn-outline inline-flex items-center"
          >
            View All Products
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;