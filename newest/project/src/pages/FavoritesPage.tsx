import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, ShoppingCart } from 'lucide-react';
import Layout from '../components/layout/Layout';
import { getFavorites, removeFromFavorites } from '../api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const FavoritesPage = () => {
  const queryClient = useQueryClient();
  const { addToCart } = useCart();
  
  const { data: favorites, isLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites
  });

  const removeMutation = useMutation({
    mutationFn: removeFromFavorites,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      toast.success('Removed from favorites');
    }
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="container-custom py-8">
          <div className="text-center">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-custom py-8">
        <h1 className="text-3xl font-bold mb-8">My Favorites</h1>

        {favorites?.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-soft">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-gray-100 rounded-full">
              <Heart size={32} className="text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold mb-4">No favorites yet</h2>
            <p className="text-gray-600 mb-8">
              Start adding products to your favorites list!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites?.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-soft overflow-hidden">
                <div className="relative">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <button
                    onClick={() => removeMutation.mutate(product.id)}
                    className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50"
                  >
                    <Heart size={20} className="text-red-500 fill-current" />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="font-medium text-lg mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.brand}</p>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold">
                        ${product.discountPrice || product.price}
                      </span>
                      {product.discountPrice && (
                        <span className="ml-2 text-sm text-gray-500 line-through">
                          ${product.price}
                        </span>
                      )}
                    </div>
                    
                    <button
                      onClick={() => {
                        addToCart(product, 1, product.sizes[0].size);
                        toast.success('Added to cart');
                      }}
                      className="btn btn-primary p-2"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default FavoritesPage;