import axios from 'axios';

const api = axios.create({
  baseURL: '../showsatlite/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products
export const getProducts = () => api.get('/products').then(res => res.data);
export const getProduct = (id: string) => api.get(`/products/${id}`).then(res => res.data);
export const createProduct = (data: any) => api.post('/products', data);
export const updateProduct = (id: string, data: any) => api.put(`/products/${id}`, data);
export const deleteProduct = (id: string) => api.delete(`/products/${id}`);

// Categories
export const getCategories = () => api.get('/categories').then(res => res.data);
export const createCategory = (data: any) => api.post('/categories', data);
export const updateCategory = (id: string, data: any) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id: string) => api.delete(`/categories/${id}`);

// Brands
export const getBrands = () => api.get('/brands').then(res => res.data);
export const createBrand = (data: any) => api.post('/brands', data);
export const updateBrand = (id: string, data: any) => api.put(`/brands/${id}`, data);
export const deleteBrand = (id: string) => api.delete(`/brands/${id}`);

// Favorites
export const getFavorites = () => api.get('/favorites').then(res => res.data);
export const addToFavorites = (productId: string) => api.post('/favorites', { productId });
export const removeFromFavorites = (productId: string) => api.delete(`/favorites/${productId}`);

// Settings
export const getSettings = () => api.get('/settings').then(res => res.data);
export const updateSettings = (data: any) => api.put('/settings', data);

export default api;