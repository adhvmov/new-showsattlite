export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  type: string;
  brand: string;
  images: string[];
  sizes: ProductSize[];
  specs: {
    screenSize: string;
    resolution: string;
    smartTv: boolean;
    connectivity: string[];
    additionalFeatures?: string[];
  };
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface ProductSize {
  size: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  additionalServices: AdditionalService[];
}

export interface AdditionalService {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  openingHours: string;
}

export interface CheckoutDetails {
  deliveryMethod: 'delivery' | 'pickup';
  paymentMethod: 'cash' | 'visa' | 'benefit';
  address?: {
    fullName: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    postalCode: string;
  };
  pickupBranch?: Branch;
}

export type ProductFilterOptions = {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  sizes: string[];
  types: string[];
  rating?: number;
  inStock?: boolean;
};