import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, X } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import { fetchProducts } from '../utils/api';
import { Product } from '../types/product';

const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters
  const [filters, setFilters] = useState({
    brand: searchParams.get('brand') || '',
    priceRange: searchParams.get('price') || '',
    size: searchParams.get('size') || '',
    resolution: searchParams.get('resolution') || '',
    sortBy: searchParams.get('sort') || 'featured'
  });
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    // Apply filters and search whenever products, filters, or search term change
    if (products.length > 0) {
      let result = [...products];
      
      // Brand filter
      if (filters.brand) {
        result = result.filter(p => p.brand.toLowerCase() === filters.brand.toLowerCase());
      }
      
      // Price range filter
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split('-').map(Number);
        result = result.filter(p => p.price >= min && (max ? p.price <= max : true));
      }
      
      // Size filter
      if (filters.size) {
        result = result.filter(p => p.size === filters.size);
      }
      
      // Resolution filter
      if (filters.resolution) {
        result = result.filter(p => p.resolution === filters.resolution);
      }
      
      // Search term
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        result = result.filter(p => 
          p.name.toLowerCase().includes(term) || 
          p.description.toLowerCase().includes(term)
        );
      }
      
      // Sort
      switch (filters.sortBy) {
        case 'price-low':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          result.sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        default: // featured
          result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      }
      
      setFilteredProducts(result);
      
      // Update URL params
      const params: Record<string, string> = {};
      if (filters.brand) params.brand = filters.brand;
      if (filters.priceRange) params.price = filters.priceRange;
      if (filters.size) params.size = filters.size;
      if (filters.resolution) params.resolution = filters.resolution;
      if (filters.sortBy && filters.sortBy !== 'featured') params.sort = filters.sortBy;
      if (searchTerm) params.search = searchTerm;
      
      setSearchParams(params);
    }
  }, [products, filters, searchTerm, setSearchParams]);

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is applied via useEffect
  };

  const clearFilters = () => {
    setFilters({
      brand: '',
      priceRange: '',
      size: '',
      resolution: '',
      sortBy: 'featured'
    });
    setSearchTerm('');
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">All TVs</h1>
        
        {/* Mobile filter toggle */}
        <div className="md:hidden mb-4">
          <button
            onClick={toggleFilters}
            className="flex items-center justify-center w-full py-2 px-4 border border-gray-300 rounded-md text-gray-700 bg-white"
          >
            <Filter size={16} className="mr-2" />
            <span>Filters</span>
            {(filters.brand || filters.priceRange || filters.size || filters.resolution || filters.sortBy !== 'featured') && (
              <span className="ml-1 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                !
              </span>
            )}
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters - Desktop (always visible) and Mobile (toggleable) */}
          <div className={`w-full md:w-64 bg-white rounded-lg shadow-sm overflow-hidden ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-medium text-gray-800">Filters</h3>
              {(filters.brand || filters.priceRange || filters.size || filters.resolution || filters.sortBy !== 'featured' || searchTerm) && (
                <button 
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Clear All
                </button>
              )}
            </div>
            
            <div className="p-4 border-b border-gray-200">
              <h4 className="font-medium text-gray-700 mb-3">Brand</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="brand"
                    value=""
                    checked={filters.brand === ''}
                    onChange={() => handleFilterChange('brand', '')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">All Brands</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="brand"
                    value="jvc"
                    checked={filters.brand === 'jvc'}
                    onChange={() => handleFilterChange('brand', 'jvc')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">JVC</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="brand"
                    value="magic"
                    checked={filters.brand === 'magic'}
                    onChange={() => handleFilterChange('brand', 'magic')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">Magic</span>
                </label>
              </div>
            </div>
            
            <div className="p-4 border-b border-gray-200">
              <h4 className="font-medium text-gray-700 mb-3">Price Range</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="price"
                    value=""
                    checked={filters.priceRange === ''}
                    onChange={() => handleFilterChange('priceRange', '')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">All Prices</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="price"
                    value="0-500"
                    checked={filters.priceRange === '0-500'}
                    onChange={() => handleFilterChange('priceRange', '0-500')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">Under $500</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="price"
                    value="500-1000"
                    checked={filters.priceRange === '500-1000'}
                    onChange={() => handleFilterChange('priceRange', '500-1000')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">$500 - $1000</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="price"
                    value="1000-2000"
                    checked={filters.priceRange === '1000-2000'}
                    onChange={() => handleFilterChange('priceRange', '1000-2000')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">$1000 - $2000</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="price"
                    value="2000-"
                    checked={filters.priceRange === '2000-'}
                    onChange={() => handleFilterChange('priceRange', '2000-')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">$2000 & Above</span>
                </label>
              </div>
            </div>
            
            <div className="p-4 border-b border-gray-200">
              <h4 className="font-medium text-gray-700 mb-3">Screen Size</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="size"
                    value=""
                    checked={filters.size === ''}
                    onChange={() => handleFilterChange('size', '')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">All Sizes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="size"
                    value="32"
                    checked={filters.size === '32'}
                    onChange={() => handleFilterChange('size', '32')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">32 inch</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="size"
                    value="43"
                    checked={filters.size === '43'}
                    onChange={() => handleFilterChange('size', '43')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">43 inch</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="size"
                    value="50"
                    checked={filters.size === '50'}
                    onChange={() => handleFilterChange('size', '50')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">50 inch</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="size"
                    value="55"
                    checked={filters.size === '55'}
                    onChange={() => handleFilterChange('size', '55')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">55 inch</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="size"
                    value="65"
                    checked={filters.size === '65'}
                    onChange={() => handleFilterChange('size', '65')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">65 inch & Above</span>
                </label>
              </div>
            </div>
            
            <div className="p-4">
              <h4 className="font-medium text-gray-700 mb-3">Resolution</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="resolution"
                    value=""
                    checked={filters.resolution === ''}
                    onChange={() => handleFilterChange('resolution', '')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">All Resolutions</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="resolution"
                    value="HD"
                    checked={filters.resolution === 'HD'}
                    onChange={() => handleFilterChange('resolution', 'HD')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">HD (720p)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="resolution"
                    value="Full HD"
                    checked={filters.resolution === 'Full HD'}
                    onChange={() => handleFilterChange('resolution', 'Full HD')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">Full HD (1080p)</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="resolution"
                    value="4K"
                    checked={filters.resolution === '4K'}
                    onChange={() => handleFilterChange('resolution', '4K')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">4K Ultra HD</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="resolution"
                    value="8K"
                    checked={filters.resolution === '8K'}
                    onChange={() => handleFilterChange('resolution', '8K')}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-600">8K</span>
                </label>
              </div>
            </div>
          </div>
          
          {/* Products */}
          <div className="flex-1">
            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <form onSubmit={handleSearch} className="flex-grow">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search TVs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </form>
              
              <div className="sm:w-48">
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="w-full py-2 px-4 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
            
            {/* Applied Filters */}
            {(filters.brand || filters.priceRange || filters.size || filters.resolution || searchTerm) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {searchTerm && (
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Search: {searchTerm}
                    <button 
                      onClick={() => setSearchTerm('')}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                
                {filters.brand && (
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Brand: {filters.brand.toUpperCase()}
                    <button 
                      onClick={() => handleFilterChange('brand', '')}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                
                {filters.priceRange && (
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Price: {
                      filters.priceRange === '0-500' ? 'Under $500' :
                      filters.priceRange === '500-1000' ? '$500-$1000' :
                      filters.priceRange === '1000-2000' ? '$1000-$2000' :
                      '$2000 & Above'
                    }
                    <button 
                      onClick={() => handleFilterChange('priceRange', '')}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                
                {filters.size && (
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Size: {filters.size}" 
                    <button 
                      onClick={() => handleFilterChange('size', '')}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
                
                {filters.resolution && (
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center">
                    Resolution: {filters.resolution}
                    <button 
                      onClick={() => handleFilterChange('resolution', '')}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            )}
            
            {/* Product Count */}
            <div className="mb-4 text-gray-600">
              Showing {filteredProducts.length} of {products.length} TVs
            </div>
            
            {/* Product Grid */}
            <ProductGrid products={filteredProducts} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;