import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import OrderForm from '../components/checkout/OrderForm';
import OrderSummary from '../components/checkout/OrderSummary';

const CheckoutPage: React.FC = () => {
  const { cart } = useCart();

  return (
    <div className="bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className="flex mb-6 text-sm">
          <Link to="/" className="text-gray-500 hover:text-gray-700">Home</Link>
          <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
          <Link to="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
          <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
          <span className="text-gray-700 font-medium">Checkout</span>
        </nav>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Checkout</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="flex justify-center mb-4">
              <ShoppingCart size={64} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any TVs to your cart yet.
            </p>
            <Link 
              to="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <OrderForm />
            </div>
            <div className="lg:col-span-1">
              <OrderSummary />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;