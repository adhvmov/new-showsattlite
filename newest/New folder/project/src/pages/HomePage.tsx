import React from 'react';
import Layout from '../components/layout/Layout';
import HeroCarousel from '../components/home/HeroCarousel';
import ProductShowcase from '../components/home/ProductShowcase';
import FeaturesSection from '../components/home/FeaturesSection';
import CategoryShowcase from '../components/home/CategoryShowcase';
import PromoSection from '../components/home/PromoSection';
import BrandsSlider from '../components/home/BrandsSlider';

const HomePage: React.FC = () => {
  return (
    <Layout>
      <HeroCarousel />
      <ProductShowcase />
      <FeaturesSection />
      <CategoryShowcase />
      <PromoSection />
      <BrandsSlider />
    </Layout>
  );
};

export default HomePage;