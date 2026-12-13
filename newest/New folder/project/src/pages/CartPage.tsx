import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ChevronsRight } from 'lucide-react';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="container-custom py-12">
        <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
        
        {cart.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-soft overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Cart Items</h2>
                  
                  <div className="divide-y divide-gray-200">
                    {cart.map((item, index) => {
                      const sizePrice = item.product.sizes.find(
                        size => size.size === item.selectedSize
                      )?.price || item.product.price;
                      
                      const servicesPrice = item.additionalServices?.reduce(
                        (sum, service) => service.selected ? sum + service.price : sum, 
                        0
                      ) || 0;
                      
                      const itemTotal = (sizePrice + servicesPrice) * item.quantity;
                      
                      return (
                        <div key={`${item.product.id}-${index}`} className="py-6 first:pt-0 last:pb-0">
                          <div className="flex flex-col sm:flex-row">
                            {/* Product Image */}
                            <div className="sm:w-24 h-24 bg-gray-100 rounded overflow-hidden mb-4 sm:mb-0">
                              <img 
                                src={item.product.images[0]} 
                                alt={item.product.name} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            
                            {/* Product Details */}
                            <div className="sm:ml-6 flex-grow">
                              <div className="flex flex-col sm:flex-row sm:justify-between">
                                <div>
                                  <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                                  <p className="text-sm text-gray-600 mt-1">Size: {item.selectedSize}</p>
                                  
                                  {/* Additional Services */}
                                  {item.additionalServices?.some(service => service.selected) && (
                                    <div className="mt-2">
                                      <p className="text-xs text-gray-500">Additional Services:</p>
                                      <ul className="text-xs text-gray-500 mt-1">
                                        {item.additionalServices
                                          .filter(service => service.selected)
                                          .map(service => (
                                            <li key={service.id} className="flex items-center">
                                              <span className="text-primary-500 mr-1">✓</span>
                                              {service.name} (+${service.price})
                                            </li>
                                          ))
                                        }
                                      </ul>
                                    </div>
                                  )}
                                </div>
                                
                                <div className="mt-4 sm:mt-0 text-right">
                                  <p className="font-medium text-gray-900">${itemTotal.toFixed(2)}</p>
                                  {item.quantity > 1 && (
                                    <p className="text-xs text-gray-500">
                                      ${(sizePrice + servicesPrice).toFixed(2)} each
                                    </p>
                                  )}
                                </div>
                              </div>
                              
                              <div className="flex items-center justify-between mt-4">
                                {/* Quantity Controls */}
                                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                                  <button
                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="px-3 py-1 text-center w-10">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                                
                                {/* Remove Button */}
                                <button
                                  onClick={() => removeFromCart(item.product.id)}
                                  className="text-gray-500 hover:text-red-500 transition-colors flex items-center"
                                >
                                  <Trash2 size={16} className="mr-1" />
                                  <span className="text-sm">Remove</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <button 
                  onClick={() => navigate('/products')}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700"
                >
                  <ArrowLeft size={16} className="mr-2" />
                  Continue Shopping
                </button>
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg shadow-soft overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium">${cartTotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-medium">Calculated at checkout</span>
                    </div>
                    
                    <div className="border-t pt-4 flex justify-between">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-lg font-bold">${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => navigate('/checkout')}
                    className="w-full btn btn-primary py-3 mt-6 inline-flex items-center justify-center"
                  >
                    Proceed to Checkout
                    <ChevronsRight size={20} className="ml-2" />
                  </button>
                  
                  <div className="mt-6 flex items-center justify-center text-sm text-gray-600">
                    <ShoppingBag size={16} className="mr-2" />
                    <span>Items in your cart are not reserved.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-soft">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-gray-100 rounded-full">
              <ShoppingBag size={32} className="text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">
              Looks like you haven't added anything to your cart yet!
            </p>
            <Link to="/products" className="btn btn-primary px-8 py-3">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CartPage;