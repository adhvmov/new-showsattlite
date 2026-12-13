import React from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ArrowRight } from 'lucide-react';

const carouselItems = [
  {
    id: 1,
    title: 'Experience Next-Level Entertainment',
    subtitle: 'Discover the latest OLED & QLED TVs',
    description: 'Immerse yourself in breathtaking picture quality with vibrant colors and perfect blacks.',
    image: 'https://images.pexels.com/photos/775907/pexels-photo-775907.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    btnText: 'Shop Premium TVs',
    btnLink: '/products?category=TV',
    position: 'left',
  },
  {
    id: 2,
    title: 'Elevate Your Home Theater',
    subtitle: 'Complete Entertainment Solutions',
    description: 'Transform your living room into a cinematic experience with immersive audio and stunning visuals.',
    image: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    btnText: 'Explore Packages',
    btnLink: '/products?category=HomeTheater',
    position: 'right',
  },
  {
    id: 3,
    title: 'Smart Home Integration',
    subtitle: 'Seamless Control at Your Fingertips',
    description: 'Connect your devices for a unified entertainment experience with voice control and smart features.',
    image: 'https://images.pexels.com/photos/3142597/pexels-photo-3142597.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    btnText: 'Learn More',
    btnLink: '/smart-home',
    position: 'center',
  }
];

const HeroCarousel: React.FC = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    pauseOnHover: true,
    arrows: false
  };

  return (
    <div className="hero-carousel relative">
      <Slider {...settings}>
        {carouselItems.map((item) => (
          <div key={item.id} className="relative h-[90vh] min-h-[600px]">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40"></div>
            </div>
            <div className="container-custom h-full relative z-10">
              <div className={`flex h-full items-center ${
                item.position === 'right' 
                  ? 'justify-end text-right' 
                  : item.position === 'center' 
                    ? 'justify-center text-center' 
                    : 'justify-start text-left'
              }`}>
                <div className={`max-w-xl ${
                  item.position === 'center' ? 'px-4' : item.position === 'right' ? 'pl-4' : 'pr-4'
                } py-8 animate-fade-in`}>
                  <p className="text-accent-400 font-medium mb-2">{item.subtitle}</p>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                    {item.title}
                  </h1>
                  <p className="text-white/80 text-lg mb-8">
                    {item.description}
                  </p>
                  <Link 
                    to={item.btnLink} 
                    className="btn btn-accent px-6 py-3 text-base inline-flex items-center"
                  >
                    {item.btnText}
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroCarousel;