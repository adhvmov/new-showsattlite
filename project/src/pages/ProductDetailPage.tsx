import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Check, ChevronRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { fetchProductById, fetchProductsByBrand } from '../utils/api';
import { Product } from '../types/product';
import ProductGrid from '../components/products/ProductGrid';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart, cart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>('description');

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const productData = await fetchProductById(id);
        setProduct(productData);
        
        // Load similar products from the same brand
        const brandProducts = await fetchProductsByBrand(productData.brand);
        setSimilarProducts(brandProducts.filter(p => p.id !== id).slice(0, 4));
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  useEffect(() => {
    // Check if product is already in cart
    if (product && cart.some(item => item.id === product.id)) {
      setAddedToCart(true);
    } else {
      setAddedToCart(false);
    }
  }, [cart, product]);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-200 rounded"></div>
            <div className="space-y-4">
              <div className="h-10 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-12 bg-gray-200 rounded w-1/2 mt-8"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-8">The product you are looking for doesn't exist or has been removed.</p>
        <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Browse All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex mb-6 text-sm">
        <Link to="/" className="text-gray-500 hover:text-gray-700">Home</Link>
        <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
        <Link to="/products" className="text-gray-500 hover:text-gray-700">Products</Link>
        <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
        <Link to={`/products?brand=${product.brand.toLowerCase()}`} className="text-gray-500 hover:text-gray-700">
          {product.brand}
        </Link>
        <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />
        <span className="text-gray-700 font-medium">{product.name}</span>
      </nav>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="relative mb-4">
            <img 
              src={product.image}
              alt={product.name}
              className="w-full h-auto rounded-md object-contain"
              style={{ maxHeight: '400px' }}
            />
            {product.discount > 0 && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {product.discount}% OFF
              </div>
            )}
          </div>
          
          {/* Thumbnails would go here if we had multiple images */}
          <div className="hidden grid grid-cols-5 gap-2">
            {/* Placeholder for multiple images */}
          </div>
        </div>
        
        {/* Product Details */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
          
          {/* Brand and Rating */}
          <div className="flex items-center mb-4">
            <Link to={`/products?brand=${product.brand.toLowerCase()}`} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm mr-4">
              {product.brand}
            </Link>
            <div className="flex items-center">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < product.rating ? 'fill-current' : ''}`} 
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-2">
                ({product.reviews} reviews)
              </span>
            </div>
          </div>
          
          {/* Price */}
          <div className="mb-6">
            {product.discount > 0 ? (
              <div className="flex items-center">
                <span className="text-2xl font-bold text-blue-600">
                  ${(product.price - (product.price * product.discount / 100)).toFixed(2)}
                </span>
                <span className="text-lg text-gray-500 line-through ml-3">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Free delivery on orders over $500
            </p>
          </div>
          
          {/* Quick Specs */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Quick Overview</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <Check size={18} className="text-green-500 mr-2 mt-0.5" />
                <span>Screen Size: {product.size} inches</span>
              </li>
              <li className="flex items-start">
                <Check size={18} className="text-green-500 mr-2 mt-0.5" />
                <span>Resolution: {product.resolution}</span>
              </li>
              <li className="flex items-start">
                <Check size={18} className="text-green-500 mr-2 mt-0.5" />
                <span>Smart TV: {product.smartTv ? 'Yes' : 'No'}</span>
              </li>
              <li className="flex items-start">
                <Check size={18} className="text-green-500 mr-2 mt-0.5" />
                <span>Connectivity: {product.connectivity.join(', ')}</span>
              </li>
            </ul>
          </div>
          
          {/* Add to Cart */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex border border-gray-300 rounded-md">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 border-r border-gray-300 hover:bg-gray-100"
              >
                -
              </button>
              <span className="px-4 py-2">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 border-l border-gray-300 hover:bg-gray-100"
              >
                +
              </button>
            </div>
            
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3 px-6 rounded-md font-medium flex items-center justify-center transition-colors ${
                addedToCart
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {addedToCart ? (
                <>
                  <Check size={18} className="mr-2" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={18} className="mr-2" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
          
          {/* Availability */}
          <div className="flex items-center text-gray-700 mb-6">
            <span className="mr-2">Availability:</span>
            {product.inStock ? (
              <span className="text-green-600 font-medium flex items-center">
                <Check size={16} className="mr-1" />
                In Stock
              </span>
            ) : (
              <span className="text-red-600 font-medium">Out of Stock</span>
            )}
          </div>
          
          {/* Description */}
          <p className="text-gray-700">{product.description}</p>
        </div>
      </div>
      
      {/* Product Tabs */}
      <div className="mb-12">
        <div className="border-b border-gray-200 mb-6">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('description')}
              className={`py-3 px-4 text-sm font-medium border-b-2 ${
                activeTab === 'description'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('specifications')}
              className={`py-3 px-4 text-sm font-medium border-b-2 ${
                activeTab === 'specifications'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-3 px-4 text-sm font-medium border-b-2 ${
                activeTab === 'reviews'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Reviews ({product.reviews})
            </button>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
          {activeTab === 'description' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Product Description</h3>
              <p className="text-gray-700 mb-4">
                {product.fullDescription || product.description}
              </p>
              <p className="text-gray-700 mb-4">
                Experience stunning visuals and vibrant colors with this {product.size}" {product.brand} {product.resolution} TV. 
                {product.smartTv ? ' Featuring smart capabilities, you can stream your favorite content from popular apps and services.' : ''}
              </p>
              <p className="text-gray-700">
                With multiple connectivity options including {product.connectivity.join(', ')}, 
                this TV offers versatile integration with your entertainment devices.
              </p>
            </div>
          )}
          
          {activeTab === 'specifications' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Technical Specifications</h3>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-left">
                  <tbody>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500 w-1/3">Brand</th>
                      <td className="px-4 py-2 text-gray-700">{product.brand}</td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Model</th>
                      <td className="px-4 py-2 text-gray-700">{product.model || `${product.brand}-${product.size}${product.resolution.replace(/\s/g, '')}`}</td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Screen Size</th>
                      <td className="px-4 py-2 text-gray-700">{product.size} inches</td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Resolution</th>
                      <td className="px-4 py-2 text-gray-700">{product.resolution}</td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Smart TV</th>
                      <td className="px-4 py-2 text-gray-700">{product.smartTv ? 'Yes' : 'No'}</td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Connectivity</th>
                      <td className="px-4 py-2 text-gray-700">{product.connectivity.join(', ')}</td>
                    </tr>
                    <tr className="border-b">
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Release Year</th>
                      <td className="px-4 py-2 text-gray-700">{new Date(product.releaseDate).getFullYear()}</td>
                    </tr>
                    <tr>
                      <th className="px-4 py-2 bg-gray-50 text-sm font-medium text-gray-500">Warranty</th>
                      <td className="px-4 py-2 text-gray-700">1 Year Manufacturer Warranty</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Customer Reviews</h3>
              <div className="flex items-center mb-6">
                <div className="flex-1">
                  <div className="flex items-center mb-1">
                    <span className="text-3xl font-bold text-gray-800 mr-2">{product.rating.toFixed(1)}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">Based on {product.reviews} reviews</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
                  Write a Review
                </button>
              </div>
              
              {/* Sample reviews */}
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <div className="flex justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-gray-800">Great TV for the price</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < 5 ? 'fill-current' : ''}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">2 weeks ago</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    I'm very pleased with this TV. The picture quality is excellent, and the smart features work smoothly. 
                    Setup was easy, and the remote is intuitive to use.
                  </p>
                  <p className="text-gray-500 text-sm mt-2">By John D.</p>
                </div>
                
                <div className="border-b pb-4">
                  <div className="flex justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-gray-800">Good but could be better</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < 4 ? 'fill-current' : ''}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">1 month ago</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    The TV has great picture quality and the size is perfect for my living room. The only issue I have is that 
                    sometimes the smart interface lags a bit. Otherwise, I'm happy with my purchase.
                  </p>
                  <p className="text-gray-500 text-sm mt-2">By Sarah M.</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-gray-800">Excellent TV, highly recommend!</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < 5 ? 'fill-current' : ''}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">2 months ago</span>
                  </div>
                  <p className="text-gray-700 text-sm">
                    This TV exceeded my expectations. The picture is crystal clear, the sound is good for its built-in speakers, 
                    and the smart features are easy to navigate. I especially love how thin and sleek it looks on my wall.
                  </p>
                  <p className="text-gray-500 text-sm mt-2">By Michael T.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Similar Products</h2>
            <Link 
              to={`/products?brand=${product.brand.toLowerCase()}`}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View All <ChevronRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <ProductGrid products={similarProducts} />
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;