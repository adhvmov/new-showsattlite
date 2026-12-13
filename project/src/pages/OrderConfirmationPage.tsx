import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronRight } from 'lucide-react';

interface LocationState {
  orderId?: string;
}

const OrderConfirmationPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId } = (location.state as LocationState) || {};
  
  useEffect(() => {
    // If there's no order ID, redirect to home
    if (!orderId) {
      navigate('/');
    }
  }, [orderId, navigate]);

  if (!orderId) {
    return null; // Will redirect due to the useEffect
  }

  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className="flex mb-6 text-sm">
          <Link to="/" className="text-gray-500 hover:text-gray-700">Home</Link>
          <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
          <Link to="/checkout" className="text-gray-500 hover:text-gray-700">Checkout</Link>
          <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
          <span className="text-gray-700 font-medium">Order Confirmation</span>
        </nav>
        
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <CheckCircle size={64} className="text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
            <p className="text-gray-600">
              Thank you for your order. Your order has been received and is being processed.
            </p>
          </div>
          
          <div className="border-t border-b border-gray-200 py-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-semibold text-gray-800">{orderId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Order Date:</span>
              <span className="font-semibold text-gray-800">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">What Happens Next?</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-600 rounded-full h-5 w-5 flex items-center justify-center font-medium text-sm flex-shrink-0 mt-0.5 mr-2">1</span>
                <span>You will receive an order confirmation email with your order details.</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-600 rounded-full h-5 w-5 flex items-center justify-center font-medium text-sm flex-shrink-0 mt-0.5 mr-2">2</span>
                <span>Our team will verify your order and process it.</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-600 rounded-full h-5 w-5 flex items-center justify-center font-medium text-sm flex-shrink-0 mt-0.5 mr-2">3</span>
                <span>If you chose delivery, we'll prepare your items for shipment and contact you to confirm delivery details.</span>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-600 rounded-full h-5 w-5 flex items-center justify-center font-medium text-sm flex-shrink-0 mt-0.5 mr-2">4</span>
                <span>If you chose pickup, we'll notify you when your order is ready for collection at our store.</span>
              </li>
            </ul>
          </div>
          
          <div className="text-center space-y-4">
            <p className="text-gray-600">
              If you have any questions about your order, please contact our customer service team.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors inline-block"
              >
                Return to Home
              </Link>
              <Link 
                to="/products"
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md transition-colors inline-block"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;