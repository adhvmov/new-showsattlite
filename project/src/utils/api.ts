import { Product } from '../types/product';

// Mock data for 20 TVs (10 JVC and 10 Magic)
const products: Product[] = [
  // JVC TVs
  {
    id: 'jvc-1',
    name: 'JVC 55" 4K Ultra HD Smart LED TV',
    brand: 'JVC',
    description: 'Experience stunning 4K resolution with this JVC Smart TV featuring HDR and built-in streaming apps.',
    price: 599.99,
    discount: 10,
    image: 'https://images.pexels.com/photos/6782570/pexels-photo-6782570.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 55,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Bluetooth', 'Wi-Fi'],
    releaseDate: '2023-04-15',
    rating: 4.5,
    reviews: 128,
    inStock: true,
    featured: true
  },
  {
    id: 'jvc-2',
    name: 'JVC 43" Full HD Smart TV',
    brand: 'JVC',
    description: 'Compact and feature-rich, this 43-inch Full HD TV brings your content to life with vivid colors.',
    price: 349.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976094/pexels-photo-6976094.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 43,
    resolution: 'Full HD',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi'],
    releaseDate: '2023-01-10',
    rating: 4.2,
    reviews: 94,
    inStock: true,
    featured: false
  },
  {
    id: 'jvc-3',
    name: 'JVC 65" QLED 4K Smart TV',
    brand: 'JVC',
    description: 'Premium QLED technology delivers incredible brightness and color accuracy with this large 65-inch display.',
    price: 899.99,
    discount: 15,
    image: 'https://images.pexels.com/photos/6633920/pexels-photo-6633920.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 65,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Bluetooth', 'Wi-Fi', 'Ethernet'],
    releaseDate: '2023-07-22',
    rating: 4.8,
    reviews: 67,
    inStock: true,
    featured: true
  },
  {
    id: 'jvc-4',
    name: 'JVC 32" HD Ready TV',
    brand: 'JVC',
    description: 'Perfect for smaller spaces, this 32-inch TV offers good picture quality and essential features at an affordable price.',
    price: 199.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976088/pexels-photo-6976088.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 32,
    resolution: 'HD',
    smartTv: false,
    connectivity: ['HDMI', 'USB'],
    releaseDate: '2022-11-05',
    rating: 3.9,
    reviews: 112,
    inStock: true,
    featured: false
  },
  {
    id: 'jvc-5',
    name: 'JVC 50" 4K HDR Smart TV',
    brand: 'JVC',
    description: 'Immerse yourself in 4K content with HDR support for enhanced contrast and vibrant colors.',
    price: 499.99,
    discount: 5,
    image: 'https://images.pexels.com/photos/6476071/pexels-photo-6476071.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 50,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi', 'Ethernet'],
    releaseDate: '2023-03-18',
    rating: 4.3,
    reviews: 86,
    inStock: true,
    featured: false
  },
  {
    id: 'jvc-6',
    name: 'JVC 75" 8K UHD Smart TV',
    brand: 'JVC',
    description: 'The ultimate viewing experience with stunning 8K resolution and premium audio quality.',
    price: 1499.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976101/pexels-photo-6976101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 75,
    resolution: '8K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Bluetooth', 'Wi-Fi', 'Ethernet'],
    releaseDate: '2023-09-10',
    rating: 4.9,
    reviews: 42,
    inStock: true,
    featured: true
  },
  {
    id: 'jvc-7',
    name: 'JVC 40" Full HD LED TV',
    brand: 'JVC',
    description: 'Sleek and efficient, this 40-inch LED TV delivers clear Full HD picture for everyday viewing.',
    price: 279.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976093/pexels-photo-6976093.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 40,
    resolution: 'Full HD',
    smartTv: false,
    connectivity: ['HDMI', 'USB'],
    releaseDate: '2022-08-15',
    rating: 4.0,
    reviews: 75,
    inStock: true,
    featured: false
  },
  {
    id: 'jvc-8',
    name: 'JVC 55" OLED 4K Smart TV',
    brand: 'JVC',
    description: 'Experience perfect blacks and infinite contrast with this premium OLED TV featuring the latest smart technology.',
    price: 1299.99,
    discount: 10,
    image: 'https://images.pexels.com/photos/6476259/pexels-photo-6476259.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 55,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Bluetooth', 'Wi-Fi', 'Ethernet'],
    releaseDate: '2023-06-05',
    rating: 4.7,
    reviews: 58,
    inStock: true,
    featured: true
  },
  {
    id: 'jvc-9',
    name: 'JVC 43" 4K Gaming TV',
    brand: 'JVC',
    description: 'Designed for gamers with low input lag, high refresh rate, and VRR support for smooth gameplay.',
    price: 449.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/8105115/pexels-photo-8105115.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 43,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI 2.1', 'USB', 'Bluetooth', 'Wi-Fi'],
    releaseDate: '2023-05-12',
    rating: 4.6,
    reviews: 63,
    inStock: true,
    featured: false
  },
  {
    id: 'jvc-10',
    name: 'JVC 65" Outdoor TV',
    brand: 'JVC',
    description: 'Weather-resistant design made for outdoor entertainment with high brightness for visibility in sunlight.',
    price: 1899.99,
    discount: 5,
    image: 'https://images.pexels.com/photos/6476528/pexels-photo-6476528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 65,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth'],
    releaseDate: '2023-08-20',
    rating: 4.5,
    reviews: 38,
    inStock: true,
    featured: false
  },
  
  // Magic TVs
  {
    id: 'magic-1',
    name: 'Magic 50" 4K Smart Android TV',
    brand: 'Magic',
    description: 'Powered by Android TV OS with built-in Google Assistant and access to thousands of apps from the Google Play Store.',
    price: 479.99,
    discount: 8,
    image: 'https://images.pexels.com/photos/5901103/pexels-photo-5901103.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 50,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth', 'Ethernet'],
    releaseDate: '2023-02-10',
    rating: 4.4,
    reviews: 92,
    inStock: true,
    featured: true
  },
  {
    id: 'magic-2',
    name: 'Magic 32" HD Smart TV',
    brand: 'Magic',
    description: 'Compact smart TV perfect for bedrooms and small spaces with easy access to streaming services.',
    price: 189.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976254/pexels-photo-6976254.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 32,
    resolution: 'HD',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi'],
    releaseDate: '2022-10-15',
    rating: 4.1,
    reviews: 103,
    inStock: true,
    featured: false
  },
  {
    id: 'magic-3',
    name: 'Magic 65" QLED 4K Smart TV',
    brand: 'Magic',
    description: 'Quantum Dot technology delivers vibrant colors and deep contrasts for a premium viewing experience.',
    price: 849.99,
    discount: 12,
    image: 'https://images.pexels.com/photos/5552789/pexels-photo-5552789.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 65,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth', 'Ethernet'],
    releaseDate: '2023-07-05',
    rating: 4.7,
    reviews: 74,
    inStock: true,
    featured: true
  },
  {
    id: 'magic-4',
    name: 'Magic 43" Full HD Smart TV',
    brand: 'Magic',
    description: 'Affordable yet feature-rich smart TV with Full HD resolution for crystal clear picture quality.',
    price: 329.99,
    discount: 5,
    image: 'https://images.pexels.com/photos/5552812/pexels-photo-5552812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 43,
    resolution: 'Full HD',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi'],
    releaseDate: '2022-11-20',
    rating: 4.2,
    reviews: 88,
    inStock: true,
    featured: false
  },
  {
    id: 'magic-5',
    name: 'Magic 75" Mini LED 4K TV',
    brand: 'Magic',
    description: 'Mini LED backlighting provides exceptional brightness and precise local dimming for incredible picture quality.',
    price: 1299.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976765/pexels-photo-6976765.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 75,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI 2.1', 'USB', 'Wi-Fi', 'Bluetooth', 'Ethernet'],
    releaseDate: '2023-09-02',
    rating: 4.8,
    reviews: 46,
    inStock: true,
    featured: true
  },
  {
    id: 'magic-6',
    name: 'Magic 55" 4K HDR Smart TV',
    brand: 'Magic',
    description: 'HDR10+ and Dolby Vision support brings movies and shows to life with enhanced contrast and color.',
    price: 549.99,
    discount: 10,
    image: 'https://images.pexels.com/photos/5750001/pexels-photo-5750001.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 55,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth'],
    releaseDate: '2023-03-25',
    rating: 4.5,
    reviews: 82,
    inStock: true,
    featured: false
  },
  {
    id: 'magic-7',
    name: 'Magic 85" 8K Smart TV',
    brand: 'Magic',
    description: 'Immerse yourself in the future of television with this massive 85-inch 8K display with AI upscaling.',
    price: 2499.99,
    discount: 5,
    image: 'https://images.pexels.com/photos/5552817/pexels-photo-5552817.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 85,
    resolution: '8K',
    smartTv: true,
    connectivity: ['HDMI 2.1', 'USB', 'Wi-Fi 6', 'Bluetooth 5.0', 'Ethernet'],
    releaseDate: '2023-08-15',
    rating: 4.9,
    reviews: 35,
    inStock: true,
    featured: true
  },
  {
    id: 'magic-8',
    name: 'Magic 40" Full HD TV',
    brand: 'Magic',
    description: 'Basic but reliable TV for everyday viewing with good picture quality and essential connectivity.',
    price: 249.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/5552869/pexels-photo-5552869.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 40,
    resolution: 'Full HD',
    smartTv: false,
    connectivity: ['HDMI', 'USB'],
    releaseDate: '2022-06-10',
    rating: 3.8,
    reviews: 95,
    inStock: true,
    featured: false
  },
  {
    id: 'magic-9',
    name: 'Magic 55" OLED 4K Smart TV',
    brand: 'Magic',
    description: 'Self-lit OLED pixels deliver perfect blacks and infinite contrast for a stunning viewing experience.',
    price: 1199.99,
    discount: 15,
    image: 'https://images.pexels.com/photos/6976817/pexels-photo-6976817.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 55,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI', 'USB', 'Wi-Fi', 'Bluetooth', 'Ethernet'],
    releaseDate: '2023-05-20',
    rating: 4.8,
    reviews: 62,
    inStock: true,
    featured: true
  },
  {
    id: 'magic-10',
    name: 'Magic 43" Gaming TV',
    brand: 'Magic',
    description: 'Designed for gamers with 120Hz refresh rate, VRR, and ALLM for responsive and smooth gameplay.',
    price: 429.99,
    discount: 0,
    image: 'https://images.pexels.com/photos/6976073/pexels-photo-6976073.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    size: 43,
    resolution: '4K',
    smartTv: true,
    connectivity: ['HDMI 2.1', 'USB', 'Wi-Fi', 'Bluetooth'],
    releaseDate: '2023-04-15',
    rating: 4.6,
    reviews: 57,
    inStock: true,
    featured: false
  }
];

// Simulate API calls with timeouts
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Get all products
export const fetchProducts = async (): Promise<Product[]> => {
  await delay(500); // Simulate network delay
  return [...products];
};

// Get product by ID
export const fetchProductById = async (id: string): Promise<Product> => {
  await delay(300);
  const product = products.find(p => p.id === id);
  if (!product) {
    throw new Error('Product not found');
  }
  return { ...product };
};

// Get products by brand
export const fetchProductsByBrand = async (brand: string): Promise<Product[]> => {
  await delay(400);
  return products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
};

// Submit order
export interface OrderData {
  products: Product[];
  customer: {
    name: string;
    phone: string;
    address?: string;
    location?: string;
    notes?: string;
    orderType: 'delivery' | 'pickup';
    paymentMethod: 'cash' | 'visa' | 'benefit';
  };
  total: number;
}

export const submitOrder = async (orderData: OrderData): Promise<{ success: boolean; orderId: string }> => {
  await delay(1000); // Simulate processing time
  
  // Simulate calling ERPNext API to create sales order
  console.log('Creating sales order in ERPNext:', orderData);
  
  // Generate random order ID
  const orderId = 'ORD' + Math.floor(100000 + Math.random() * 900000);
  
  return {
    success: true,
    orderId
  };
};