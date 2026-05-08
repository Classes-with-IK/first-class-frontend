import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Eye, X, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const popularProducts = [
  {
    id: 1,
    name: 'Casual Black Romper',
    category: 'Jumpsuit',
    price: 30000,
    image: '/images/product-romper.jpg',
    description: 'Comfortable and stylish black romper perfect for casual outings and summer days.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White'],
    material: '95% Cotton, 5% Spandex',
    care: 'Machine wash cold, tumble dry low',
    rating: 4.5,
    reviews: 89,
    inStock: true,
  },
  {
    id: 2,
    name: 'Brown short dress',
    category: 'Dress',
    price: 28000,
    image: '/images/product-brown-dress.jpg',
    description: 'Elegant brown short dress perfect for daytime events and casual gatherings.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Brown', 'Beige'],
    material: '100% Polyester',
    care: 'Hand wash cold',
    rating: 4.3,
    reviews: 67,
    inStock: true,
  },
  {
    id: 3,
    name: 'Black Wrap Peplum Top with Pant',
    category: 'Two Piece',
    price: 35000,
    image: '/images/product-black-two-piece.jpg',
    description: 'Chic black wrap peplum top paired with matching pants for a sophisticated look.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy'],
    material: '95% Polyester, 5% Spandex',
    care: 'Dry clean only',
    rating: 4.7,
    reviews: 112,
    inStock: true,
  },
  {
    id: 4,
    name: 'Coffee brown & nude combo dress',
    category: 'Dress',
    price: 25000,
    image: '/images/product-brown-dress.jpg',
    description: 'Beautiful coffee brown and nude combo dress for a unique and elegant style.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Brown/Nude', 'Black/Nude'],
    material: '90% Polyester, 10% Elastane',
    care: 'Hand wash cold',
    rating: 4.4,
    reviews: 78,
    inStock: true,
  },
  {
    id: 5,
    name: 'Black Mesh Evening Dress',
    category: 'Dress',
    price: 25000,
    image: '/images/product-mesh-dress.jpg',
    description: 'Stunning black mesh evening dress perfect for formal events and parties.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Red'],
    material: '85% Nylon, 15% Spandex',
    care: 'Hand wash cold, lay flat to dry',
    rating: 4.8,
    reviews: 156,
    inStock: true,
  },
  {
    id: 6,
    name: 'Faded Blue Jean Trousers',
    category: 'Jeans',
    price: 70000,
    image: '/images/product-blue-jeans.jpg',
    description: 'Stylish faded blue jeans trousers with perfect fit and comfort.',
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Blue', 'Black', 'Grey'],
    material: '98% Cotton, 2% Elastane',
    care: 'Machine wash cold, tumble dry low',
    rating: 4.6,
    reviews: 203,
    inStock: true,
  },
  {
    id: 7,
    name: 'Polished Leather Loafers',
    category: 'Footwear',
    price: 45000,
    image: '/images/leather-loafers.png',
    description: 'Premium hand-finished leather loafers with a sleek profile, perfect for corporate and formal events.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Brown', 'Black', 'Tan'],
    material: '100% Genuine Leather',
    care: 'Wipe with a damp cloth, use leather polish',
    rating: 4.8,
    reviews: 124,
    inStock: true,
  },
  {
    id: 8,
    name: 'Silver Dial Classic Watch',
    category: 'Accessories',
    price: 35000,
    image: '/images/classic-watch.png',
    description: 'Timeless analog timepiece featuring a silver dial and a premium black leather strap.',
    sizes: ['Standard'],
    colors: ['Silver/Black', 'Gold/Brown'],
    material: 'Stainless Steel, Genuine Leather',
    care: 'Keep away from water and strong magnets',
    rating: 4.6,
    reviews: 56,
    inStock: true,
  },
  {
    id: 9,
    name: 'Camel Wool Overcoat',
    category: 'Outerwear',
    price: 65000,
    image: '/images/camel-overcoat.png',
    description: 'Sophisticated double-breasted overcoat in a warm camel tone, designed for a sharp winter look.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Camel', 'Charcoal', 'Navy'],
    material: '80% Wool, 20% Nylon',
    care: 'Dry clean only',
    rating: 4.9,
    reviews: 42,
    inStock: true,
  },
  {
    id: 10,
    name: 'Navy Slim-Fit Suit',
    category: 'Formal Wear',
    price: 85000,
    image: '/images/navy-suit.png',
    description: 'Expertly tailored navy blue suit with a modern slim-fit cut, ideal for weddings and boardroom meetings.',
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    colors: ['Navy', 'Black', 'Dark Grey'],
    material: 'Premium Wool Blend',
    care: 'Dry clean only',
    rating: 4.7,
    reviews: 210,
    inStock: true,
  },
  {
    id: 11,
    name: 'Stealth Performance Set',
    category: 'Active Wear',
    price: 28000,
    image: '/images/active-set.png',
    description: 'Breathable, moisture-wicking compression set designed for high-intensity training and comfort.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Graphite'],
    material: '85% Polyester, 15% Elastane',
    care: 'Machine wash cold, air dry',
    rating: 4.5,
    reviews: 156,
    inStock: true,
  },
  {
    id: 12,
    name: 'Chocolate Senator Set',
    category: 'Traditional',
    price: 40000,
    image: '/images/senator-set.png',
    description: 'A refined traditional Senator set featuring a clean finish and high-quality textured fabric.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colors: ['Chocolate Brown', 'White', 'Midnight Blue'],
    material: 'High-grade Cashmere Cotton',
    care: 'Hand wash or dry clean',
    rating: 4.8,
    reviews: 312,
    inStock: true,
  },
  {
    id: 13,
    name: 'Essential Olive Tee & Denim',
    category: 'Casual Wear',
    price: 15000,
    image: '/images/olive-tee-denim.png',
    description: 'A versatile olive green crewneck tee made from soft, heavy-weight cotton for a premium feel.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Olive', 'White', 'Black', 'Grey'],
    material: '100% Organic Cotton',
    care: 'Machine wash cold with like colors',
    rating: 4.4,
    reviews: 95,
    inStock: true,
  },
];

const PopularProducts = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notification, setNotification] = useState<{ show: boolean; message: string; type: string }>({
    show: false,
    message: '',
    type: ''
  });
  const { addToCart } = useCart();

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollability, 300);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleAddToCart = (product: typeof popularProducts[0]) => {
    if (!addToCart) {
      showNotification('Cart system error. Please refresh.', 'error');
      return;
    }
    
    try {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
        category: product.category,
      });
      showNotification(`${product.name} added to cart!`, 'success');
    } catch (error) {
      console.error('Add to cart error:', error);
      showNotification('Failed to add item to cart.', 'error');
    }
  };

  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
  };

  const handleAddToCartFromModal = () => {
    if (!addToCart) {
      showNotification('Cart system error.', 'error');
      return;
    }
    if (!selectedSize) {
      showNotification('Please select a size', 'error');
      return;
    }
    
    try {
      const cartItem = {
        id: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        quantity: quantity,
        image: selectedProduct.image,
        category: selectedProduct.category,
        size: selectedSize,
        color: selectedColor || selectedProduct.colors?.[0] || '',
      };
      addToCart(cartItem);
      showNotification(`${quantity} × ${selectedProduct.name} added to cart!`, 'success');
      setTimeout(() => setSelectedProduct(null), 1500);
    } catch (error) {
      console.error('Modal add to cart error:', error);
      showNotification('Failed to add item to cart.', 'error');
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating)
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-gray-900 mb-12">
            Popular
          </h2>

          <div className="relative">
            <button
              onClick={() => scroll('left')}
              className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all duration-300 hover:bg-orange-500 hover:text-white hover:border-orange-500 rounded-full ${
                canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => scroll('right')}
              className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white border border-gray-200 shadow-md flex items-center justify-center transition-all duration-300 hover:bg-orange-500 hover:text-white hover:border-orange-500 rounded-full ${
                canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              ref={scrollRef}
              onScroll={checkScrollability}
              className="flex gap-6 overflow-x-auto hide-scrollbar scroll-smooth pb-4"
            >
              {popularProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-72 group cursor-pointer product-card"
                >
                  <div className="relative h-96 overflow-hidden bg-gray-100 rounded-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x500?text=No+Image';
                      }}
                    />
                    
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
                      <button 
                        onClick={() => handleQuickView(product)}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-colors shadow-lg"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-colors shadow-lg"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                    <h3 className="text-gray-900 font-medium mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-orange-500 font-semibold">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 max-w-md mx-auto">
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ 
                  width: scrollRef.current 
                    ? `${(scrollRef.current.clientWidth / scrollRef.current.scrollWidth) * 100}%` 
                    : '20%' 
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Notification Toast */}
      {notification.show && (
        <div className="fixed bottom-4 right-4 z-50 animate-slide-up">
          <div className={`px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
            notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
          }`}>
            {notification.type === 'success' ? (
              <ShoppingCart className="w-5 h-5" />
            ) : (
              <X className="w-5 h-5" />
            )}
            <span>{notification.message}</span>
          </div>
        </div>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-scale-in">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute right-4 top-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>

            <div className="grid md:grid-cols-2 gap-8 p-6">
              <div className="space-y-4">
                <div className="relative h-96 rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-orange-500 font-medium">{selectedProduct.category}</p>
                  <h2 className="text-2xl font-bold text-gray-900 mt-1">{selectedProduct.name}</h2>
                </div>

                <div className="flex items-center gap-3">
                  {renderStars(selectedProduct.rating)}
                  <span className="text-sm text-gray-500">({selectedProduct.reviews} reviews)</span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-orange-500">{formatPrice(selectedProduct.price)}</span>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Select Size <span className="text-red-500">*</span></h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedProduct.sizes.map((size: string) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-lg border-2 font-medium transition-all ${
                          selectedSize === size
                            ? 'border-orange-500 bg-orange-500 text-white'
                            : 'border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-500'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {!selectedSize && (
                    <p className="text-xs text-red-500 mt-1">Please select a size</p>
                  )}
                </div>

                {selectedProduct.colors && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Select Color</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProduct.colors.map((color: string) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                            selectedColor === color
                              ? 'border-orange-500 bg-orange-500 text-white'
                              : 'border-gray-300 text-gray-700 hover:border-orange-500'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Quantity</h4>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-medium text-gray-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors"
                    >
                      +
                    </button>
                    <span className="text-sm text-gray-500">In Stock: {selectedProduct.inStock ? '✓ Available' : 'Out of Stock'}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-100">
                  <div className="flex gap-2 text-sm">
                    <span className="font-medium text-gray-900">Material:</span>
                    <span className="text-gray-600">{selectedProduct.material}</span>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <span className="font-medium text-gray-900">Care:</span>
                    <span className="text-gray-600">{selectedProduct.care}</span>
                  </div>
                </div>

                <button
                  onClick={handleAddToCartFromModal}
                  className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart ({quantity})
                </button>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <Truck className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                    <p className="text-xs text-gray-600">Free Shipping</p>
                    <p className="text-xs text-gray-400">On orders ₦50000+</p>
                  </div>
                  <div className="text-center">
                    <Shield className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                    <p className="text-xs text-gray-600">Secure Payment</p>
                    <p className="text-xs text-gray-400">100% Protected</p>
                  </div>
                  <div className="text-center">
                    <RefreshCw className="w-5 h-5 text-gray-500 mx-auto mb-2" />
                    <p className="text-xs text-gray-600">Easy Returns</p>
                    <p className="text-xs text-gray-400">30 Days Policy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PopularProducts;