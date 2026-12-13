import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { products, additionalServices as availableServices } from '../data/productData';
import { Product, AdditionalService } from '../types';
import { useCart } from '../context/CartContext';
import { Star, Truck, Check, Plus, Minus, ShoppingCart, ChevronRight, Info } from 'lucide-react';
import ProductImageCarousel from '../components/product/ProductImageCarousel';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [additionalServices, setAdditionalServices] = useState<AdditionalService[]>([]);
  
  // Find product by ID
  useEffect(() => {
    setLoading(true);
    // Simulate API delay
    const timer = setTimeout(() => {
      if (productId) {
        const foundProduct = products.find(p => p.id === productId);
        if (foundProduct) {
          setProduct(foundProduct);
          setSelectedSize(foundProduct.sizes[0].size);
          setAdditionalServices(availableServices.map(service => ({...service, selected: false})));
        }
      }
      setLoading(false);
    }, 400);
    
    return () => clearTimeout(timer);
  }, [productId]);

  const handleServiceToggle = (serviceId: string) => {
    setAdditionalServices(prev => 
      prev.map(service => 
        service.id === serviceId 
          ? { ...service, selected: !service.selected } 
          : service
      )
    );
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    if (product && selectedSize) {
      addToCart(product, quantity, selectedSize, additionalServices);
      navigate('/cart');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container-custom py-12">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 w-1/3 rounded mb-4"></div>
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/2">
                <div className="bg-gray-200 aspect-square rounded-lg"></div>
              </div>
              <div className="lg:w-1/2">
                <div className="h-8 bg-gray-200 w-3/4 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 w-1/2 rounded mb-6"></div>
                <div className="h-6 bg-gray-200 w-1/4 rounded mb-6"></div>
                <div className="h-24 bg-gray-200 rounded mb-6"></div>
                <div className="h-10 bg-gray-200 rounded-full w-full mb-4"></div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container-custom py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <button 
            onClick={() => navigate('/products')} 
            className="btn btn-primary"
          >
            Browse Products
          </button>
        </div>
      </Layout>
    );
  }

  // Calculate price based on selected size
  const sizePrice = product.sizes.find(size => size.size === selectedSize)?.price || product.price;
  const selectedServicesPrice = additionalServices
    .filter(service => service.selected)
    .reduce((sum, service) => sum + service.price, 0);
  const totalPrice = sizePrice + selectedServicesPrice;

  return (
    <Layout>
      <div className="container-custom py-8">
        {/* Breadcrumb */}
        <nav className="flex text-sm text-gray-500 mb-8">
          <button onClick={() => navigate('/')} className="hover:text-primary-600">Home</button>
          <ChevronRight size={16} className="mx-2" />
          <button onClick={() => navigate('/products')} className="hover:text-primary-600">Products</button>
          <ChevronRight size={16} className="mx-2" />
          <button 
            onClick={() => navigate(`/products?category=${product.category}`)} 
            className="hover:text-primary-600"
          >
            {product.category}
          </button>
          <ChevronRight size={16} className="mx-2" />
          <span className="text-gray-900">{product.name}</span>
        </nav>
        
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Product Images */}
          <div className="lg:w-1/2">
            <ProductImageCarousel images={product.images} detailed />
          </div>
          
          {/* Product Info */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            <div className="flex items-center mb-4">
              <div className="flex items-center mr-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.floor(product.rating) ? "text-accent-500 fill-accent-500" : "text-gray-300"}
                  />
                ))}
              </div>
              <span className="text-gray-600">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
            </div>
            
            <div className="mb-6">
              {product.discountPrice ? (
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-gray-900 mr-3">${product.discountPrice}</span>
                  <span className="text-lg text-gray-500 line-through">${product.price}</span>
                  <span className="ml-2 px-2 py-1 bg-accent-500 text-white text-xs font-semibold rounded">
                    Save ${(product.price - product.discountPrice).toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="text-3xl font-bold text-gray-900">${product.price}</span>
              )}
            </div>
            
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Quick Overview</h2>
              <ul className="space-y-1 text-gray-700">
                <li><strong>Screen Size:</strong> {product.specs.screenSize}</li>
                <li><strong>Resolution:</strong> {product.specs.resolution}</li>
                <li><strong>Smart TV:</strong> {product.specs.smartTv ? 'Yes' : 'No'}</li>
                <li>
                  <strong>Connectivity:</strong> {product.specs.connectivity.join(', ')}
                </li>
              </ul>
            </div>
            
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Select Size</h2>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <div key={size.size} className="size-selector">
                    <input
                      type="radio"
                      id={`size-${size.size}`}
                      name="size"
                      className="sr-only"
                      checked={selectedSize === size.size}
                      onChange={() => setSelectedSize(size.size)}
                    />
                    <label
                      htmlFor={`size-${size.size}`}
                      className={`
                        cursor-pointer px-4 py-2 border rounded-lg text-center block transition-colors
                        ${selectedSize === size.size ? 'bg-primary-500 text-white border-primary-500' : 'border-gray-300 hover:border-primary-300'}
                      `}
                    >
                      {size.size}
                      <span className="block text-sm">${size.price}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Additional Services</h2>
              <div className="space-y-3">
                {additionalServices.map((service) => (
                  <label 
                    key={service.id} 
                    className={`
                      flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors
                      ${service.selected ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-300'}
                    `}
                  >
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id={`service-${service.id}`}
                        checked={service.selected}
                        onChange={() => handleServiceToggle(service.id)}
                        className="hidden"
                      />
                      <div className={`
                        flex-shrink-0 w-5 h-5 mr-3 border rounded flex items-center justify-center
                        ${service.selected ? 'bg-primary-500 border-primary-500' : 'border-gray-300'}
                      `}>
                        {service.selected && <Check size={14} className="text-white" />}
                      </div>
                      <div>
                        <span className="font-medium">{service.name}</span>
                        <span className="block text-sm text-gray-600">+${service.price}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="flex items-center mb-8">
              <div className="flex items-center border border-gray-300 rounded-l-lg overflow-hidden">
                <button
                  onClick={decreaseQuantity}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2 text-center w-12">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              
              <button
                onClick={handleAddToCart}
                className="flex-grow ml-2 btn btn-primary py-3 text-base inline-flex items-center justify-center rounded-l-none"
              >
                <ShoppingCart size={20} className="mr-2" />
                Add to Cart - ${(totalPrice * quantity).toFixed(2)}
              </button>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg flex items-start">
              <Truck className="text-primary-600 mr-3 flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="font-medium">Free shipping on orders over $500</p>
                <p className="text-sm text-gray-600">Estimated delivery: 3-5 business days</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Description */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Product Description</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">{product.description}</p>
            <p className="text-gray-700 mb-4">
              Experience entertainment like never before with this premium TV featuring cutting-edge technology.
              Immerse yourself in stunning visuals with vibrant colors and incredible clarity that brings your
              favorite movies, shows, and games to life.
            </p>
            <p className="text-gray-700">
              The built-in smart features give you easy access to streaming services, while the multiple
              connectivity options ensure compatibility with all your devices. Whether you're watching
              movies, gaming, or simply browsing, this TV delivers an exceptional viewing experience
              every time.
            </p>
          </div>
        </div>
        
        {/* Specifications */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Technical Specifications</h2>
          <div className="overflow-hidden border border-gray-200 rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Screen Size
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.specs.screenSize}
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Resolution
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.specs.resolution}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Display Type
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.type}
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Smart TV
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.specs.smartTv ? 'Yes' : 'No'}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Connectivity
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.specs.connectivity.join(', ')}
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Brand
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {product.brand}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetailPage;