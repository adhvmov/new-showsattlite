import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, AdditionalService } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, selectedSize: string, additionalServices?: AdditionalService[]) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to parse cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Calculate cart total and count
    const total = cart.reduce((sum, item) => {
      // Get the price for the selected size
      const sizePrice = item.product.sizes.find(size => size.size === item.selectedSize)?.price || item.product.price;
      
      // Add the price of additional services
      const servicesPrice = item.additionalServices?.reduce(
        (serviceSum, service) => service.selected ? serviceSum + service.price : serviceSum, 
        0
      ) || 0;
      
      return sum + (sizePrice + servicesPrice) * item.quantity;
    }, 0);
    
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    setCartTotal(total);
    setCartCount(count);
  }, [cart]);

  const addToCart = (
    product: Product, 
    quantity: number, 
    selectedSize: string, 
    additionalServices: AdditionalService[] = []
  ) => {
    setCart(prevCart => {
      // Check if this product with the same size is already in the cart
      const existingItemIndex = prevCart.findIndex(
        item => item.product.id === product.id && item.selectedSize === selectedSize
      );
      
      if (existingItemIndex !== -1) {
        // If it exists, update the quantity and services
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + quantity,
          additionalServices: additionalServices
        };
        return updatedCart;
      } else {
        // If it doesn't exist, add it as a new item
        return [...prevCart, { product, quantity, selectedSize, additionalServices }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(prevCart => 
      prevCart.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};