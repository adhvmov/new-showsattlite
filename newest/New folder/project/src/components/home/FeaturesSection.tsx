import React from 'react';
import { CreditCard, Truck, HeadphonesIcon, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Truck className="h-10 w-10 text-primary-600" />,
    title: 'Free Delivery',
    description: 'Free shipping on all orders over $500'
  },
  {
    icon: <CreditCard className="h-10 w-10 text-primary-600" />,
    title: 'Secure Payment',
    description: 'Multiple secure payment options'
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary-600" />,
    title: 'Warranty Protection',
    description: 'Extended warranty options available'
  },
  {
    icon: <HeadphonesIcon className="h-10 w-10 text-primary-600" />,
    title: 'Expert Support',
    description: '24/7 customer service support'
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-soft hover:shadow-product transition-shadow duration-300"
            >
              <div className="mb-4 p-3 bg-primary-50 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;