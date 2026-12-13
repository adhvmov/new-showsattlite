import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 'tvs',
    name: 'Televisions',
    description: 'Explore our range of stunning 4K, OLED, and QLED TVs',
    image: 'https://images.pexels.com/photos/6782661/pexels-photo-6782661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    link: '/products?category=TV'
  },
  {
    id: 'audio',
    name: 'Audio Systems',
    description: 'Immersive sound experiences for your home',
    image: 'https://images.pexels.com/photos/164651/pexels-photo-164651.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    link: '/products?category=Audio'
  },
  {
    id: 'hometheater',
    name: 'Home Theater',
    description: 'Complete solutions for the ultimate entertainment setup',
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    link: '/products?category=HomeTheater'
  }
];

const CategoryShowcase: React.FC = () => {
  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our curated selection of premium electronics categories to find exactly what you need
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link 
              key={category.id}
              to={category.link}
              className="group overflow-hidden rounded-xl relative h-80 block shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              ></div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
                <p className="text-white/80 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {category.description}
                </p>
                <span className="inline-block text-accent-300 font-medium group-hover:text-accent-400 transition-colors">
                  Shop Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;