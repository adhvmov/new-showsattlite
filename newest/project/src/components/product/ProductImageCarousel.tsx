import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface ProductImageCarouselProps {
  images: string[];
  detailed?: boolean;
}

const ProductImageCarousel: React.FC<ProductImageCarouselProps> = ({ images, detailed = false }) => {
  const settings = {
    dots: detailed,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: !detailed,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: detailed,
    lazyLoad: 'ondemand' as const
  };

  return (
    <div className={detailed ? 'product-detailed-carousel' : 'product-thumbnail-carousel'}>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index}>
            <img 
              src={image} 
              alt={`Product view ${index + 1}`} 
              className={`w-full ${
                detailed 
                  ? 'h-[500px] object-contain' 
                  : 'aspect-[4/3] object-cover rounded-t-lg'
              }`}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ProductImageCarousel;