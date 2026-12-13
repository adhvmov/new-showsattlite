import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const brands = [
  { id: 'samsung', name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
  { id: 'lg', name: 'LG', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/LG_Logo_%282015%29.svg' },
  { id: 'sony', name: 'Sony', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg' },
  { id: 'philips', name: 'Philips', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Philips_Brand_Wordmark_2023.svg' },
  { id: 'panasonic', name: 'Panasonic', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Panasonic_logo_%28Blue%29.svg' },
  { id: 'hisense', name: 'Hisense', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Hisense_logo.svg' },
  { id: 'tcl', name: 'TCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/11/TCL_Corporation_logo.svg' }
];

const BrandsSlider: React.FC = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 4000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2
        }
      }
    ]
  };

  return (
    <section className="py-12 bg-white border-t border-b border-gray-200">
      <div className="container-custom">
        <h3 className="text-center text-lg font-medium text-gray-500 mb-8">Trusted Premium Brands</h3>
        <Slider {...settings}>
          {brands.map((brand) => (
            <div key={brand.id} className="px-6">
              <div className="h-16 flex items-center justify-center">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="max-h-8 max-w-full opacity-70 hover:opacity-100 transition-opacity duration-300" 
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default BrandsSlider;