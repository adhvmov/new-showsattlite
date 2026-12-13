import { Product } from '../types';

export const products: Product[] = [
  {
    id: "1",
    name: "Samsung Neo QLED 4K Smart TV",
    description: "Experience next-level clarity with Samsung's Neo QLED technology. This 55-inch Smart TV delivers breathtaking picture quality with deep blacks, vibrant colors, and incredible brightness.",
    price: 1299.99,
    discountPrice: 999.99,
    category: "TV",
    type: "QLED",
    brand: "Samsung",
    images: [
      "https://images.pexels.com/photos/6782570/pexels-photo-6782570.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/6782571/pexels-photo-6782571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/6782661/pexels-photo-6782661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "55\"", price: 999.99 },
      { size: "65\"", price: 1299.99 },
      { size: "75\"", price: 1799.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI", "USB", "Bluetooth", "Wi-Fi", "Ethernet"]
    },
    rating: 4.8,
    reviewCount: 245,
    inStock: true,
    isBestSeller: true
  },
  {
    id: "2",
    name: "LG C2 OLED 4K Smart TV",
    description: "The LG C2 OLED TV delivers perfect blacks, infinite contrast, and over a billion colors for a viewing experience like no other. Powered by the α9 Gen5 AI Processor 4K and webOS smart platform.",
    price: 1499.99,
    discountPrice: 1299.99,
    category: "TV",
    type: "OLED",
    brand: "LG",
    images: [
      "https://images.pexels.com/photos/6976094/pexels-photo-6976094.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/6976087/pexels-photo-6976087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/6976073/pexels-photo-6976073.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "48\"", price: 1199.99 },
      { size: "55\"", price: 1299.99 },
      { size: "65\"", price: 1799.99 },
      { size: "77\"", price: 2699.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI 2.1", "USB", "Bluetooth", "Wi-Fi", "Ethernet", "eARC"]
    },
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
    isBestSeller: true
  },
  {
    id: "3",
    name: "Sony Bravia XR LED Smart TV",
    description: "Powered by Sony's Cognitive Processor XR, this TV understands how humans see and hear to deliver an immersive experience. With XR 4K Upscaling and Motion Clarity, everything you watch looks stunningly real.",
    price: 1099.99,
    category: "TV",
    type: "LED",
    brand: "Sony",
    images: [
      "https://images.pexels.com/photos/5552789/pexels-photo-5552789.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5552847/pexels-photo-5552847.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5552735/pexels-photo-5552735.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "55\"", price: 1099.99 },
      { size: "65\"", price: 1399.99 },
      { size: "75\"", price: 1899.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI", "USB", "Bluetooth", "Wi-Fi", "Ethernet"]
    },
    rating: 4.7,
    reviewCount: 178,
    inStock: true
  },
  {
    id: "4",
    name: "TCL 6-Series 4K QLED Smart TV",
    description: "The TCL 6-Series combines stunning 4K HDR and mini-LED technology for unrivaled contrast, brightness, and game-changing performance with THX Certified Game Mode.",
    price: 649.99,
    category: "TV",
    type: "QLED",
    brand: "TCL",
    images: [
      "https://images.pexels.com/photos/3637739/pexels-photo-3637739.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/3938465/pexels-photo-3938465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/3970337/pexels-photo-3970337.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "55\"", price: 649.99 },
      { size: "65\"", price: 899.99 },
      { size: "75\"", price: 1299.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI", "USB", "Bluetooth", "Wi-Fi"]
    },
    rating: 4.6,
    reviewCount: 423,
    inStock: true,
    isBestSeller: true
  },
  {
    id: "5",
    name: "Hisense U8 Mini-LED Smart TV",
    description: "Experience unparalleled brightness and contrast with Hisense's Mini-LED technology. This TV delivers astounding picture quality with the latest VIDAA smart system for seamless streaming.",
    price: 799.99,
    category: "TV",
    type: "Mini-LED",
    brand: "Hisense",
    images: [
      "https://images.pexels.com/photos/5760473/pexels-photo-5760473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5760474/pexels-photo-5760474.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5077037/pexels-photo-5077037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "55\"", price: 799.99 },
      { size: "65\"", price: 999.99 },
      { size: "75\"", price: 1499.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI", "USB", "Bluetooth", "Wi-Fi", "Ethernet"]
    },
    rating: 4.5,
    reviewCount: 156,
    inStock: true
  },
  {
    id: "6",
    name: "Philips Ambilight 4K Smart TV",
    description: "Immerse yourself in a whole new experience with Philips Ambilight technology that projects a halo of light around your TV. Features P5 Perfect Picture Engine for stunning visuals.",
    price: 899.99,
    category: "TV",
    type: "LED",
    brand: "Philips",
    images: [
      "https://images.pexels.com/photos/5082566/pexels-photo-5082566.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5082567/pexels-photo-5082567.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "50\"", price: 799.99 },
      { size: "55\"", price: 899.99 },
      { size: "65\"", price: 1199.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI", "USB", "Bluetooth", "Wi-Fi"]
    },
    rating: 4.6,
    reviewCount: 89,
    inStock: true
  },
  {
    id: "7",
    name: "Samsung Frame QLED 4K Smart TV",
    description: "The Frame transforms from a TV into a beautiful work of art. With customizable bezels and Art Mode, this QLED 4K TV becomes a stunning addition to your home decor when not in use.",
    price: 1499.99,
    category: "TV",
    type: "QLED",
    brand: "Samsung",
    images: [
      "https://images.pexels.com/photos/5552999/pexels-photo-5552999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5552988/pexels-photo-5552988.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5553050/pexels-photo-5553050.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "43\"", price: 999.99 },
      { size: "50\"", price: 1299.99 },
      { size: "55\"", price: 1499.99 },
      { size: "65\"", price: 1999.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI", "USB", "Bluetooth", "Wi-Fi", "Ethernet"]
    },
    rating: 4.7,
    reviewCount: 203,
    inStock: true,
    isNew: true
  },
  {
    id: "8",
    name: "Sony A80K OLED 4K Smart TV",
    description: "Experience pure blacks and vibrant colors with Sony's OLED technology powered by the Cognitive Processor XR. With Acoustic Surface Audio+, the screen becomes the speaker for perfectly matched sound and visuals.",
    price: 1799.99,
    category: "TV",
    type: "OLED",
    brand: "Sony",
    images: [
      "https://images.pexels.com/photos/5552794/pexels-photo-5552794.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5552581/pexels-photo-5552581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      "https://images.pexels.com/photos/5552594/pexels-photo-5552594.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    ],
    sizes: [
      { size: "55\"", price: 1799.99 },
      { size: "65\"", price: 2499.99 },
      { size: "77\"", price: 3499.99 }
    ],
    specs: {
      screenSize: "55 inches",
      resolution: "4K Ultra HD",
      smartTv: true,
      connectivity: ["HDMI 2.1", "USB", "Bluetooth", "Wi-Fi", "Ethernet", "eARC"]
    },
    rating: 4.9,
    reviewCount: 127,
    inStock: true,
    isNew: true
  }
];

export const availableCategories = ["TV", "Audio", "Home Theater", "Accessories"];
export const availableBrands = ["Samsung", "LG", "Sony", "TCL", "Hisense", "Philips"];
export const availableTypes = ["OLED", "QLED", "LED", "Mini-LED", "Micro-LED", "LCD"];

export const branches: Branch[] = [
  {
    id: "1",
    name: "Downtown Flagship Store",
    address: "123 Tech Avenue",
    city: "New York",
    openingHours: "Mon-Sat: 10am-9pm, Sun: 11am-7pm"
  },
  {
    id: "2",
    name: "Westside Electronics Center",
    address: "456 Digital Boulevard",
    city: "Los Angeles",
    openingHours: "Mon-Sat: 9am-10pm, Sun: 10am-8pm"
  },
  {
    id: "3",
    name: "Northgate Tech Hub",
    address: "789 Smart Street",
    city: "Chicago",
    openingHours: "Mon-Sat: 10am-8pm, Sun: 11am-6pm"
  }
];

export const additionalServices = [
  {
    id: "installation",
    name: "Professional Installation",
    price: 99.99,
    selected: false
  },
  {
    id: "stand-fixed",
    name: "Fixed TV Stand",
    price: 49.99,
    selected: false
  },
  {
    id: "stand-moving",
    name: "Articulating Wall Mount",
    price: 129.99,
    selected: false
  },
  {
    id: "warranty",
    name: "Extended 3-Year Warranty",
    price: 199.99,
    selected: false
  }
];

import { Branch } from '../types';