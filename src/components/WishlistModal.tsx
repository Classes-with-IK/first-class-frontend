import { useState, useEffect } from 'react';
import { X, Heart, ShoppingCart, Trash2, Loader2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface WishlistItem {
  id: number;
  productId: number;
  name: string;
  category: string;
  price: number;
  image: string;
  createdAt: string;
}

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WishlistModal({ isOpen, onClose }: WishlistModalProps) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removingId, setRemovingId] = useState<number | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    if (isOpen) {
      loadWishlist();
    }
  }, [isOpen]);

  const loadWishlist = async () => {
    try {
      setIsLoading(true);
      // Simulate API call - replace with actual API
      const mockWishlist: WishlistItem[] = [
        {
          id: 1,
          productId: 1,
          name: 'Black Bodycon Dress',
          category: 'Dress',
          price: 19500,
          image: '/images/product-black-dress.jpg',
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          productId: 2,
          name: 'Blue Evening Gown',
          category: 'Gown',
          price: 55000,
          image: '/images/product-blue-dress.jpg',
          createdAt: new Date().toISOString(),
        },
      ];
      setWishlistItems(mockWishlist);
    } catch (error) {
      console.error('Failed to load wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromWishlist = async (wishlistId: number) => {
    try {
      setRemovingId(wishlistId);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setWishlistItems(prev => prev.filter(item => item.id !== wishlistId));
    } catch (error) {
      console.error('Failed to remove from wishlist:', error);
    } finally {
      setRemovingId(null);
    }
  };

  const handleAddToCart = (item: WishlistItem) => {
    addToCart({
      id: item.productId,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
      category: item.category,
    });
    alert(`${item.name} added to cart!`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-orange-500 fill-orange-500" />
            <h2 className="text-xl font-serif font-bold text-gray-900">My Wishlist</h2>
            <span className="px-2 py-1 bg-orange-100 text-orange-600 text-sm font-medium rounded-full">
              {wishlistItems.length} items
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin mb-4" />
              <p className="text-gray-500">Loading your wishlist...</p>
            </div>
          ) : wishlistItems.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-500 mb-6">Save items you love to your wishlist and revisit them anytime.</p>
              <button 
                onClick={onClose}
                className="px-6 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-500 mb-1">{item.category}</p>
                    <h4 className="font-medium text-gray-900 mb-1 truncate">{item.name}</h4>
                    <p className="text-lg font-semibold text-orange-500">{formatPrice(item.price)}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => handleAddToCart(item)}
                      className="p-2 bg-white text-gray-700 rounded-lg hover:bg-orange-500 hover:text-white transition-colors shadow-sm"
                      title="Add to cart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => removeFromWishlist(item.id)}
                      disabled={removingId === item.id}
                      className="p-2 bg-white text-gray-400 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm disabled:opacity-50"
                      title="Remove from wishlist"
                    >
                      {removingId === item.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {wishlistItems.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={onClose}
              className="w-full py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-orange-500 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}