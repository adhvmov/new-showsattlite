import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ProductFilters from '../components/product/ProductFilters';
import ProductGrid from '../components/product/ProductGrid';
import { products } from '../data/productData';
import { Product, ProductFilterOptions } from '../types';
import { useFilter } from '../context/FilterContext';
import { Filter, SlidersHorizontal } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const location = useLocation();
  const { filters, updateFilters, searchQuery, setSearchQuery } = useFilter();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [sortOption, setSortOption] = useState('featured');
  const [loading, setLoading] = useState(true);

  // Parse URL query params and update filters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const type = searchParams.get('type');
    const query = searchParams.get('query');
    
    if (category) {
      updateFilters({ categories: [category] });
    }
    
    if (brand) {
      updateFilters({ brands: [brand] });
    }
    
    if (type) {
      updateFilters({ types: [type] });
    }
    
    if (query) {
      setSearchQuery(query);
    }
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  // Filter and sort products
  useEffect(() => {
    setLoading(true);
    
    // Simulate API delay
    const timer = setTimeout(() => {
      let result = [...products];
      
      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter(
          product => 
            product.name.toLowerCase().includes(query) || 
            product.description.toLowerCase().includes(query) ||
            product.brand.toLowerCase().includes(query) ||
            product.type.toLowerCase().includes(query)
        );
      }
      
      // Filter by category
      if (filters.categories.length > 0) {
        result = result.filter(product => 
          filters.categories.includes(product.category)
        );
      }
      
      // Filter by brand
      if (filters.brands.length > 0) {
        result = result.filter(product => 
          filters.brands.includes(product.brand)
        );
      }
      
      // Filter by type
      if (filters.types.length > 0) {
        result = result.filter(product => 
          filters.types.includes(product.type)
        );
      }
      
      // Filter by price range
      result = result.filter(product => {
        const price = product.discountPrice || product.price;
        return price >= filters.priceRange[0] && price <= filters.priceRange[1];
      });
      
      // Filter by stock
      if (filters.inStock) {
        result = result.filter(product => product.inStock);
      }
      
      // Sort results
      switch (sortOption) {
        case 'price-asc':
          result = result.sort((a, b) => 
            (a.discountPrice || a.price) - (b.discountPrice || b.price)
          );
          break;
        case 'price-desc':
          result = result.sort((a, b) => 
            (b.discountPrice || b.price) - (a.discountPrice || a.price)
          );
          break;
        case 'newest':
          result = result.sort((a, b) => 
            (a.isNew ? 1 : 0) - (b.isNew ? 1 : 0)
          );
          break;
        case 'rating':
          result = result.sort((a, b) => b.rating - a.rating);
          break;
        default: // 'featured'
          result = result.sort((a, b) => 
            (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0)
          );
      }
      
      setFilteredProducts(result);
      setLoading(false);
    }, 600);
    
    return () => clearTimeout(timer);
  }, [filters, searchQuery, sortOption]);

  return (
    <Layout>
      <div className="bg-white py-8 mb-8">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-2">Our Products</h1>
          <p className="text-gray-600">Discover our premium collection of electronics</p>
        </div>
      </div>
      
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter sidebar - hidden on mobile, shown on desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <ProductFilters 
              isMobileFiltersOpen={isMobileFiltersOpen} 
              closeMobileFilters={() => setIsMobileFiltersOpen(false)} 
            />
          </div>
          
          {/* Product content */}
          <div className="flex-grow">
            {/* Search and sorting bar */}
            <div className="bg-white rounded-lg shadow-soft p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-grow">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input pr-10"
                  />
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsMobileFiltersOpen(true)}
                    className="btn btn-outline inline-flex items-center lg:hidden"
                  >
                    <Filter size={18} className="mr-2" />
                    Filters
                  </button>
                  
                  <div className="relative">
                    <div className="flex items-center">
                      <SlidersHorizontal size={18} className="mr-2 text-gray-600" />
                      <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                        className="select appearance-none bg-transparent pr-8"
                      >
                        <option value="featured">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="newest">Newest First</option>
                        <option value="rating">Top Rated</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Filter applied indicators */}
            {(filters.categories.length > 0 || filters.brands.length > 0 || filters.types.length > 0 || searchQuery) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {searchQuery && (
                  <div className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Search: "{searchQuery}"
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="ml-1 p-1 rounded-full hover:bg-primary-200"
                    >
                      &times;
                    </button>
                  </div>
                )}
                
                {filters.categories.map(category => (
                  <div key={category} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Category: {category}
                    <button 
                      onClick={() => updateFilters({ 
                        categories: filters.categories.filter(c => c !== category) 
                      })}
                      className="ml-1 p-1 rounded-full hover:bg-primary-200"
                    >
                      &times;
                    </button>
                  </div>
                ))}
                
                {filters.brands.map(brand => (
                  <div key={brand} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Brand: {brand}
                    <button 
                      onClick={() => updateFilters({ 
                        brands: filters.brands.filter(b => b !== brand) 
                      })}
                      className="ml-1 p-1 rounded-full hover:bg-primary-200"
                    >
                      &times;
                    </button>
                  </div>
                ))}
                
                {filters.types.map(type => (
                  <div key={type} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Type: {type}
                    <button 
                      onClick={() => updateFilters({ 
                        types: filters.types.filter(t => t !== type) 
                      })}
                      className="ml-1 p-1 rounded-full hover:bg-primary-200"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* Products grid */}
            <ProductGrid products={filteredProducts} loading={loading} />
          </div>
        </div>
      </div>
      
      {/* Mobile filters - rendered but hidden, shown when toggled */}
      <ProductFilters 
        isMobileFiltersOpen={isMobileFiltersOpen} 
        closeMobileFilters={() => setIsMobileFiltersOpen(false)} 
      />
    </Layout>
  );
};

export default ProductsPage;