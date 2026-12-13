import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Plus, Heart, Eye, Minus } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import ProductImageCarousel from './ProductImageCarousel';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [showQuantity, setShowQuantity] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  const handleAddToCart = () => {
    addToCart(product, quantity, product.sizes[0].size);
    setShowQuantity(false);
    setQuantity(1);
  };

  const increaseQuantity = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="product-card card group overflow-hidden hover:-translate-y-1 transition-all duration-300">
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
        <div className="quick-actions absolute top-4 right-4 z-10 opacity-0 transition-opacity duration-300 flex flex-col gap-2">
          <button 
            className="flex items-center justify-center bg-white rounded-full h-10 w-10 shadow-md hover:bg-primary-50 transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart size={18} className="text-primary-600" />
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="flex items-center justify-center bg-white rounded-full h-10 w-10 shadow-md hover:bg-primary-50 transition-colors"
            aria-label="Quick view"
          >
            <Eye size={18} className="text-primary-600" />
          </Link>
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

        {/* TV Type */}
        <span className="inline-block text-xs bg-gray-100 text-gray-700 rounded-full px-2 py-1 mb-2">
          {product.type}
        </span>
        
        {/* Specs Summary */}
        <p className="text-sm text-gray-600 mb-3">
          {product.specs.screenSize}, {product.specs.resolution}
        </p>
        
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
          
          {showQuantity ? (
            <div className="flex items-center bg-primary-50 rounded-full">
              <button
                onClick={decreaseQuantity}
                className="flex items-center justify-center h-9 w-9 hover:bg-primary-100 rounded-l-full transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={16} className="text-primary-600" />
              </button>
              <span className="w-9 text-center text-primary-600 font-medium">{quantity}</span>
              <button
                onClick={increaseQuantity}
                className="flex items-center justify-center h-9 w-9 hover:bg-primary-100 rounded-r-full transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={16} className="text-primary-600" />
              </button>
              <button
                onClick={handleAddToCart}
                className="ml-2 flex items-center justify-center bg-primary-600 text-white rounded-full h-9 w-9 hover:bg-primary-700 transition-colors"
                aria-label="Confirm add to cart"
              >
                <ShoppingCart size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowQuantity(true)}
              className="flex items-center justify-center bg-primary-100 rounded-full h-9 w-9 hover:bg-primary-200 transition-colors"
              aria-label="Quick add"
            >
              <Plus size={18} className="text-primary-600" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;