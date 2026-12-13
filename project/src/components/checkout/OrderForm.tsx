import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { MapPin, CreditCard, Banknote, CreditCard as BenefitCard } from 'lucide-react';
import { submitOrder } from '../../utils/api';

const OrderForm: React.FC = () => {
  const { cart, clearCart, calculateTotal } = useCart();
  const navigate = useNavigate();
  
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'visa' | 'benefit'>('cash');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    location: '',
    notes: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    // Required for both delivery and pickup
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    
    // Additional validation for delivery
    if (orderType === 'delivery') {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.location.trim()) newErrors.location = 'Location is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    if (cart.length === 0) {
      alert('Your cart is empty. Please add products before checking out.');
      return;
    }
    
    setLoading(true);
    try {
      const orderData = {
        products: cart,
        customer: {
          ...formData,
          orderType,
          paymentMethod
        },
        total: calculateTotal()
      };
      
      const response = await submitOrder(orderData);
      clearCart();
      navigate('/order-confirmation', { state: { orderId: response.orderId } });
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('There was an error processing your order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Order Type Selection */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-medium text-gray-800 mb-3">Order Type</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={() => setOrderType('delivery')}
            className={`flex items-center justify-center border rounded-lg p-4 flex-1 transition-all ${
              orderType === 'delivery'
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <MapPin className="mr-2 h-5 w-5" />
            <span>Home Delivery</span>
          </button>
          <button
            type="button"
            onClick={() => setOrderType('pickup')}
            className={`flex items-center justify-center border rounded-lg p-4 flex-1 transition-all ${
              orderType === 'pickup'
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <MapPin className="mr-2 h-5 w-5" />
            <span>Pickup from Branch</span>
          </button>
        </div>
      </div>

      {/* Customer Information */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-medium text-gray-800 mb-3">Customer Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name*
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 ${
                errors.name ? 'border-red-500' : ''
              }`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number*
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className={`w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 ${
                errors.phone ? 'border-red-500' : ''
              }`}
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>
        </div>
        
        {/* Conditional fields for delivery */}
        {orderType === 'delivery' && (
          <div className="mt-4 space-y-4 form-transition">
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                Address*
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className={`w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 ${
                  errors.address ? 'border-red-500' : ''
                }`}
              />
              {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Location/Area*
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className={`w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50 ${
                  errors.location ? 'border-red-500' : ''
                }`}
              />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
            </div>
            
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                Delivery Notes (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={3}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50"
                placeholder="Special instructions for delivery"
              ></textarea>
            </div>
          </div>
        )}
      </div>
      
      {/* Payment Method */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-medium text-gray-800 mb-3">Payment Method</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setPaymentMethod('cash')}
            className={`flex flex-col items-center justify-center border rounded-lg py-3 px-4 transition-all ${
              paymentMethod === 'cash'
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <Banknote className="mb-2 h-8 w-8" />
            <span>Cash</span>
          </button>
          
          <button
            type="button"
            onClick={() => setPaymentMethod('visa')}
            className={`flex flex-col items-center justify-center border rounded-lg py-3 px-4 transition-all ${
              paymentMethod === 'visa'
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <CreditCard className="mb-2 h-8 w-8" />
            <span>Visa</span>
          </button>
          
          <button
            type="button"
            onClick={() => setPaymentMethod('benefit')}
            className={`flex flex-col items-center justify-center border rounded-lg py-3 px-4 transition-all ${
              paymentMethod === 'benefit'
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <BenefitCard className="mb-2 h-8 w-8" />
            <span>Benefit</span>
          </button>
        </div>
      </div>
      
      {/* Submit Button */}
      <div className="pt-4">
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-600 text-white font-medium py-3 px-4 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors ${
            loading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </div>
    </form>
  );
};

export default OrderForm;