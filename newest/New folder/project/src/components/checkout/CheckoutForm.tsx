import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, Store, CreditCard, DollarSign, ChevronsRight } from 'lucide-react';
import { branches } from '../../data/productData';
import { useCart } from '../../context/CartContext';
import { CheckoutDetails } from '../../types';

const CheckoutForm: React.FC = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'visa' | 'benefit'>('cash');
  const [selectedBranch, setSelectedBranch] = useState(branches[0].id);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create checkout details object
    const checkoutDetails: CheckoutDetails = {
      deliveryMethod,
      paymentMethod,
      ...(deliveryMethod === 'delivery' && { address: formData }),
      ...(deliveryMethod === 'pickup' && { 
        pickupBranch: branches.find(branch => branch.id === selectedBranch) 
      })
    };
    
    // In a real app, you would send this data to your backend
    console.log('Checkout Details:', checkoutDetails);
    console.log('Cart Items:', cart);
    
    // Clear cart and redirect to confirmation page
    clearCart();
    navigate('/thank-you');
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add some products to your cart before checking out.</p>
        <button 
          onClick={() => navigate('/products')}
          className="btn btn-primary px-6 py-3"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-white rounded-lg shadow-soft p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Delivery Method</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <button
            type="button"
            onClick={() => setDeliveryMethod('delivery')}
            className={`flex items-center p-4 border rounded-lg transition-colors ${
              deliveryMethod === 'delivery' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <Truck 
              className={`mr-3 ${deliveryMethod === 'delivery' ? 'text-primary-600' : 'text-gray-500'}`} 
              size={24} 
            />
            <div className="text-left">
              <div className="font-medium">Home Delivery</div>
              <div className="text-sm text-gray-600">Delivery to your address</div>
            </div>
          </button>
          
          <button
            type="button"
            onClick={() => setDeliveryMethod('pickup')}
            className={`flex items-center p-4 border rounded-lg transition-colors ${
              deliveryMethod === 'pickup' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <Store 
              className={`mr-3 ${deliveryMethod === 'pickup' ? 'text-primary-600' : 'text-gray-500'}`} 
              size={24} 
            />
            <div className="text-left">
              <div className="font-medium">Store Pickup</div>
              <div className="text-sm text-gray-600">Collect from one of our stores</div>
            </div>
          </button>
        </div>
        
        {deliveryMethod === 'delivery' ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="input"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="street" className="block text-sm font-medium text-gray-700 mb-1">
                Street Address
              </label>
              <input
                type="text"
                id="street"
                name="street"
                value={formData.street}
                onChange={handleInputChange}
                required
                className="input"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                  State/Province
                </label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
                  Postal Code
                </label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                  className="input"
                />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
              Select Store Location
            </label>
            <select
              id="branch"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="select"
            >
              {branches.map(branch => (
                <option key={branch.id} value={branch.id}>
                  {branch.name} - {branch.address}, {branch.city}
                </option>
              ))}
            </select>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-2">Store Details:</h4>
              {branches.find(branch => branch.id === selectedBranch) && (
                <div className="text-sm text-gray-600">
                  <p><span className="font-medium">Opening Hours:</span> {branches.find(branch => branch.id === selectedBranch)?.openingHours}</p>
                  <p className="mt-1">Please bring a valid ID for pickup.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      <div className="bg-white rounded-lg shadow-soft p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Payment Method</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => setPaymentMethod('cash')}
            className={`flex items-center p-4 border rounded-lg transition-colors ${
              paymentMethod === 'cash' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <DollarSign 
              className={`mr-2 ${paymentMethod === 'cash' ? 'text-primary-600' : 'text-gray-500'}`} 
              size={20} 
            />
            <span>Cash on Delivery</span>
          </button>
          
          <button
            type="button"
            onClick={() => setPaymentMethod('visa')}
            className={`flex items-center p-4 border rounded-lg transition-colors ${
              paymentMethod === 'visa' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <CreditCard 
              className={`mr-2 ${paymentMethod === 'visa' ? 'text-primary-600' : 'text-gray-500'}`} 
              size={20} 
            />
            <span>Credit/Debit Card</span>
          </button>
          
          <button
            type="button"
            onClick={() => setPaymentMethod('benefit')}
            className={`flex items-center p-4 border rounded-lg transition-colors ${
              paymentMethod === 'benefit' 
                ? 'border-primary-500 bg-primary-50' 
                : 'border-gray-300 hover:border-primary-300'
            }`}
          >
            <CreditCard 
              className={`mr-2 ${paymentMethod === 'benefit' ? 'text-primary-600' : 'text-gray-500'}`} 
              size={20} 
            />
            <span>Benefit Pay</span>
          </button>
        </div>
        
        {paymentMethod === 'visa' && (
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                Card Number
              </label>
              <input
                type="text"
                id="cardNumber"
                placeholder="XXXX XXXX XXXX XXXX"
                className="input"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  id="expiry"
                  placeholder="MM/YY"
                  className="input"
                />
              </div>
              <div>
                <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="text"
                  id="cvv"
                  placeholder="XXX"
                  className="input"
                />
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="bg-white rounded-lg shadow-soft p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
        
        <div className="divide-y divide-gray-200">
          {cart.map((item, index) => (
            <div key={index} className="py-4 flex items-center">
              <div className="h-16 w-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name} 
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="ml-4 flex-grow">
                <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                <p className="text-sm text-gray-600">
                  Size: {item.selectedSize} | Qty: {item.quantity}
                </p>
                {item.additionalServices?.some(service => service.selected) && (
                  <div className="text-xs text-gray-500 mt-1">
                    <p>Services:</p>
                    <ul className="list-disc list-inside ml-2">
                      {item.additionalServices
                        .filter(service => service.selected)
                        .map(service => (
                          <li key={service.id}>{service.name} (+${service.price})</li>
                        ))
                      }
                    </ul>
                  </div>
                )}
              </div>
              <div className="ml-4 text-right">
                <span className="font-medium text-gray-900">
                  ${(
                    (item.product.sizes.find(size => size.size === item.selectedSize)?.price || item.product.price) * 
                    item.quantity + 
                    (item.additionalServices?.reduce((sum, service) => service.selected ? sum + service.price : sum, 0) || 0)
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Shipping</span>
            <span className="font-medium">{deliveryMethod === 'pickup' ? 'Free' : '$25.00'}</span>
          </div>
          <div className="flex justify-between pt-4 border-t border-gray-200">
            <span className="text-lg font-bold">Total</span>
            <span className="text-lg font-bold">
              ${(cartTotal + (deliveryMethod === 'pickup' ? 0 : 25)).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex justify-end">
        <button 
          type="submit" 
          className="btn btn-primary py-3 px-6 text-lg inline-flex items-center"
        >
          Complete Order
          <ChevronsRight size={20} className="ml-2" />
        </button>
      </div>
    </form>
  );
};

export default CheckoutForm;