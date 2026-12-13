import React, { useState } from 'react';
import { X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { useFilter } from '../../context/FilterContext';
import { availableBrands, availableTypes, availableCategories } from '../../data/productData';

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const FilterSection: React.FC<FilterSectionProps> = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex items-center justify-between w-full text-left font-medium"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      <div className={`mt-3 space-y-2 ${isOpen ? 'block' : 'hidden'}`}>
        {children}
      </div>
    </div>
  );
};

interface ProductFiltersProps {
  isMobileFiltersOpen: boolean;
  closeMobileFilters: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({ 
  isMobileFiltersOpen, 
  closeMobileFilters 
}) => {
  const { filters, updateFilters, resetFilters } = useFilter();
  const [priceRange, setPriceRange] = useState(filters.priceRange);

  const handleCategoryChange = (category: string) => {
    const updatedCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    updateFilters({ categories: updatedCategories });
  };

  const handleBrandChange = (brand: string) => {
    const updatedBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    
    updateFilters({ brands: updatedBrands });
  };

  const handleTypeChange = (type: string) => {
    const updatedTypes = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type];
    
    updateFilters({ types: updatedTypes });
  };

  const handlePriceChange = (newRange: [number, number]) => {
    setPriceRange(newRange);
    updateFilters({ priceRange: newRange });
  };

  const handleInStockChange = (inStock: boolean) => {
    updateFilters({ inStock });
  };

  const filterContent = (
    <div className="p-4">
      <button 
        onClick={resetFilters}
        className="text-primary-600 hover:text-primary-800 text-sm font-medium mb-4"
      >
        Reset All Filters
      </button>
      
      <FilterSection title="Categories">
        {availableCategories.map((category) => (
          <div key={category} className="flex items-center">
            <input
              type="checkbox"
              id={`category-${category}`}
              checked={filters.categories.includes(category)}
              onChange={() => handleCategoryChange(category)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor={`category-${category}`} className="ml-2 text-sm text-gray-700">
              {category}
            </label>
          </div>
        ))}
      </FilterSection>
      
      <FilterSection title="TV Types">
        {availableTypes.map((type) => (
          <div key={type} className="flex items-center">
            <input
              type="checkbox"
              id={`type-${type}`}
              checked={filters.types.includes(type)}
              onChange={() => handleTypeChange(type)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor={`type-${type}`} className="ml-2 text-sm text-gray-700">
              {type}
            </label>
          </div>
        ))}
      </FilterSection>
      
      <FilterSection title="Brands">
        {availableBrands.map((brand) => (
          <div key={brand} className="flex items-center">
            <input
              type="checkbox"
              id={`brand-${brand}`}
              checked={filters.brands.includes(brand)}
              onChange={() => handleBrandChange(brand)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor={`brand-${brand}`} className="ml-2 text-sm text-gray-700">
              {brand}
            </label>
          </div>
        ))}
      </FilterSection>
      
      <FilterSection title={`Price Range: $${priceRange[0]} - $${priceRange[1]}`}>
        <div className="px-2">
          <div className="grid grid-cols-2 gap-4 mb-2">
            <div>
              <label htmlFor="min-price" className="text-xs text-gray-500">Min Price</label>
              <input
                type="number"
                id="min-price"
                min="0"
                max={priceRange[1]}
                value={priceRange[0]}
                onChange={(e) => handlePriceChange([parseInt(e.target.value), priceRange[1]])}
                className="w-full p-2 border border-gray-300 rounded text-sm"
              />
            </div>
            <div>
              <label htmlFor="max-price" className="text-xs text-gray-500">Max Price</label>
              <input
                type="number"
                id="max-price"
                min={priceRange[0]}
                value={priceRange[1]}
                onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value)])}
                className="w-full p-2 border border-gray-300 rounded text-sm"
              />
            </div>
          </div>
          <input
            type="range"
            min="0"
            max="5000"
            step="100"
            value={priceRange[1]}
            onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value)])}
            className="w-full"
          />
        </div>
      </FilterSection>
      
      <FilterSection title="Availability">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="in-stock"
            checked={filters.inStock}
            onChange={(e) => handleInStockChange(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <label htmlFor="in-stock" className="ml-2 text-sm text-gray-700">
            In Stock Only
          </label>
        </div>
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto pr-4">
        {filterContent}
      </div>

      {/* Mobile Filters */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={closeMobileFilters} />
          <div className="absolute inset-y-0 left-0 w-full max-w-xs bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-medium">Filters</h2>
              <button onClick={closeMobileFilters}>
                <X size={24} />
              </button>
            </div>
            <div className="overflow-y-auto h-full pb-20">
              {filterContent}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilters;