import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { CheckCircle } from 'lucide-react';

const ThankYouPage: React.FC = () => {
  return (
    <Layout>
      <div className="container-custom py-16">
        <div className="max-w-xl mx-auto text-center bg-white rounded-lg shadow-soft p-8">
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-primary-100 rounded-full">
            <CheckCircle size={40} className="text-primary-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Thank You for Your Order!</h1>
          
          <p className="text-lg text-gray-700 mb-6">
            Your order has been received and is now being processed. We've sent a confirmation 
            email with all the details.
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Order Information</h2>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-medium">ORD-{Math.floor(100000 + Math.random() * 900000)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-primary-600">Processing</span>
            </div>
          </div>
          
          <p className="text-gray-600 mb-8">
            If you have any questions about your order, feel free to contact our customer service.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn btn-primary px-6 py-3">
              Return to Home
            </Link>
            <Link to="/products" className="btn btn-outline px-6 py-3">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ThankYouPage;