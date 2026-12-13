export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  fullDescription?: string;
  price: number;
  discount: number;
  image: string;
  size: number; // in inches
  resolution: string;
  smartTv: boolean;
  connectivity: string[];
  releaseDate: string;
  model?: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured: boolean;
  quantity?: number; // Used when in cart
}