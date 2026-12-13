import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PromoSection: React.FC = () => {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Promo */}
          <div className="flex-1 relative rounded-2xl overflow-hidden shadow-product group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: 'url(https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent"></div>
            <div className="relative p-10 md:p-12 h-96 flex flex-col justify-center max-w-lg text-white">
              <span className="bg-accent-500 text-white text-sm uppercase tracking-wider font-bold px-3 py-1 rounded-full inline-block mb-4 w-fit">
                Limited Time Offer
              </span>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Save up to 30% on Selected Premium TVs
              </h3>
              <p className="text-white/80 mb-6">
                Experience breathtaking clarity with our top-of-the-line OLED and QLED displays.
              </p>
              <Link to="/deals" className="btn btn-accent px-6 py-3 inline-flex items-center self-start">
                Shop the Sale <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
          
          {/* Right Promo */}
          <div className="flex-1 relative rounded-2xl overflow-hidden shadow-product group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: 'url(https://images.pexels.com/photos/8294608/pexels-photo-8294608.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent"></div>
            <div className="relative p-10 md:p-12 h-96 flex flex-col justify-center max-w-lg text-white">
              <span className="bg-primary-600 text-white text-sm uppercase tracking-wider font-bold px-3 py-1 rounded-full inline-block mb-4 w-fit">
                New Arrivals
              </span>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Next-Gen Home Entertainment
              </h3>
              <p className="text-white/80 mb-6">
                Discover our latest smart home technology for a seamlessly connected experience.
              </p>
              <Link to="/new-arrivals" className="btn btn-primary px-6 py-3 inline-flex items-center self-start">
                Explore Now <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;