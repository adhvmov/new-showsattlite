import React, { createContext, useContext, useState } from 'react';
import { ProductFilterOptions } from '../types';
import { availableBrands, availableCategories, availableTypes } from '../data/productData';

interface FilterContextType {
  filters: ProductFilterOptions;
  updateFilters: (newFilters: Partial<ProductFilterOptions>) => void;
  resetFilters: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const initialFilters: ProductFilterOptions = {
  categories: [],
  brands: [],
  priceRange: [0, 5000],
  sizes: [],
  types: [],
  inStock: true
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<ProductFilterOptions>(initialFilters);
  const [searchQuery, setSearchQuery] = useState('');

  const updateFilters = (newFilters: Partial<ProductFilterOptions>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setSearchQuery('');
  };

  return (
    <FilterContext.Provider value={{
      filters,
      updateFilters,
      resetFilters,
      searchQuery,
      setSearchQuery
    }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
};