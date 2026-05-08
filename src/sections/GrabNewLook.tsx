import { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, ShoppingCart, X, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const looks = [
  {
    id: 1,
    name: 'Black Jean Trousers',
    price: 70000,
    image: '/images/product-black-jeans.jpg',
    isNew: true,
    category: 'Jeans',
    description: 'Premium quality black jean trousers with perfect fit. Made from high-quality denim fabric that offers both comfort and durability.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Dark Blue', 'Gray'],
    material: '98% Cotton, 2% Elastane',
    care: 'Machine wash cold, tumble dry low',
    rating: 4.5,
    reviews: 128,
    inStock: true,
  },
  {
    id: 2,
    name: 'Elegant Black Dress',
    price: 45000,
    image: '/images/product-black-dress.jpg',
    isNew: true,
    category: 'Dress',
    description: 'Stunning elegant black dress perfect for any occasion.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Burgundy'],
    material: '95% Polyester, 5% Spandex',
    care: 'Hand wash cold, hang dry',
    rating: 4.8,
    reviews: 256,
    inStock: true,
  },
  {
    id: 3,
    name: 'Pink Bodycon Dress',
    price: 32000,
    image: '/images/product-pink-dress.jpg',
    isNew: false,
    category: 'Dress',
    description: 'Chic pink bodycon dress that hugs your curves in all the right places.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Red', 'Purple'],
    material: '92% Polyester, 8% Spandex',
    care: 'Machine wash cold, gentle cycle',
    rating: 4.3,
    reviews: 89,
    inStock: true,
  },
  {
    id: 4,
    name: 'Blue Evening Gown',
    price: 55000,
    image: '/images/product-blue-dress.jpg',
    isNew: true,
    category: 'Gown',
    description: 'Breathtaking blue evening gown that makes a statement at any formal event.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Royal Blue', 'Navy', 'Teal'],
    material: '100% Polyester',
    care: 'Dry clean only',
    rating: 4.9,
    reviews: 67,
    inStock: true,
  },
  {
    id: 5,
    name: 'Brown Two Piece Set',
    price: 48000,
    image: '/images/category-two-piece.jpg',
    isNew: false,
    category: 'Two Piece',
    description: 'Stylish brown two-piece set that offers versatility and modern style.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Brown', 'Beige', 'Camel'],
    material: '70% Cotton, 30% Polyester',
    care: 'Machine wash cold',
    rating: 4.6,
    reviews: 45,
    inStock: true,
  },
  {
    id: 6,
    name: 'Navy Blue Gown',
    price: 65000,
    image: '/images/category-gown.jpg',
    isNew: true,
    category: 'Gown',
    description: 'Sophisticated navy blue gown designed for elegance and comfort.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Burgundy'],
    material: '95% Polyester, 5% Elastane',
    care: 'Dry clean recommended',
    rating: 4.7,
    reviews: 112,
    inStock: true,
  },
  {
    id: 7,
    name: 'Polished Leather Loafers',
    price: 45000,
    image: '/images/leather-loafers.png',
    isNew: true,
    category: 'Footwear',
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
    price: 35000,
    image: '/images/classic-watch.png',
    isNew: false,
    category: 'Accessories',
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
    price: 65000,
    image: '/images/camel-overcoat.png',
    isNew: true,
    category: 'Outerwear',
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
    price: 85000,
    image: '/images/navy-suit.png',
    isNew: false,
    category: 'Formal Wear',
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
    price: 28000,
    image: '/images/active-set.png',
    isNew: true,
    category: 'Active Wear',
    description: 'Breathable, moisture-wicking compression set designed for high-intensity training and comfort.',
    sizes: ['M', 'L', 'XL', 'XXL'],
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
    price: 40000,
    image: '/images/senator-set.png',
    isNew: false,
    category: 'Traditional',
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
    name: 'Essential Olive Tee',
    price: 15000,
    image: '/images/olive-tee-denim.png',
    isNew: false,
    category: 'Casual Wear',
    description: 'A versatile olive green crewneck tee made from soft, heavy-weight cotton for a premium feel.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Olive', 'White', 'Black', 'Grey'],
    material: '100% Organic Cotton',
    care: 'Machine wash cold with like colors',
    rating: 4.4,
    reviews: 95,
    inStock: true,
  }
];

const GrabNewLook = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notification, setNotification] = useState<{ show: boolean; message: string; type: string }>({
    show: false,
    message: '',
    type: ''
  });
  
  // FIXED: Direct destructuring from useCart
  const { addToCart, totalItems } = useCart();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % looks.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + looks.length) % looks.length);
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

  const handleAddToCart = () => {
    const currentLook = looks[currentIndex];
    console.log('Adding to cart:', currentLook); // Debug log
    
    if (!addToCart) {
      console.error('addToCart is not available');
      showNotification('Cart system error. Please refresh.', 'error');
      return;
    }
    
    try {
      const cartItem = {
        id: currentLook.id,
        name: currentLook.name,
        price: currentLook.price,
        quantity: 1,
        image: currentLook.image,
        category: currentLook.category,
      };
      addToCart(cartItem);
      showNotification(`${currentLook.name} added to cart!`, 'success');
    } catch (error) {
      console.error('Add to cart error:', error);
      showNotification('Failed to add item to cart.', 'error');
    }
  };

  const handleQuickView = (product: any) => {
    console.log('Quick view opened for:', product); // Debug log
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

  const currentLook = looks[currentIndex];

  return (
    <>
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">PERFECT FITS</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">Grab a new Look</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[500px] md:h-[600px] overflow-hidden bg-gray-200 rounded-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src={currentLook.image}
                  alt={currentLook.name}
                  className="w-full h-auto object-contain md:object-cover"
                  style={{ objectPosition: 'center 70%', transform: 'translateY(10%)' }}
                  onError={(e) => {
                    console.error('Image failed to load:', currentLook.image);
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/600x800?text=No+Image';
                  }}
                />
              </div>
              <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center transition-all shadow-lg rounded-full z-10">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center transition-all shadow-lg rounded-full z-10">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md bg-white shadow-lg overflow-hidden group rounded-lg">
                <div className="relative h-80 overflow-hidden bg-gray-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src={currentLook.image} 
                      alt={currentLook.name} 
                      className="w-full h-auto object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x500?text=No+Image';
                      }}
                    />
                  </div>
                  {currentLook.isNew && <div className="absolute top-4 left-4 bg-gray-900 text-white px-3 py-1 text-sm font-medium rounded z-10">NEW</div>}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <button onClick={() => handleQuickView(currentLook)} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-colors shadow-lg"><Eye className="w-5 h-5" /></button>
                    <button onClick={handleAddToCart} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 hover:bg-orange-500 hover:text-white transition-colors shadow-lg"><ShoppingCart className="w-5 h-5" /></button>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">{currentLook.name}</h3>
                  <p className="text-orange-500 font-semibold text-lg">{formatPrice(currentLook.price)}</p>
                  <button onClick={handleAddToCart} className="mt-4 w-full bg-gray-900 text-white py-2 font-medium hover:bg-orange-500 transition-colors rounded">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {looks.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-orange-500 w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
              />
            ))}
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
              {/* Product Image */}
              <div className="space-y-4">
                <div className="relative h-96 rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  {selectedProduct.isNew && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 text-sm font-medium rounded">
                      NEW
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 border-2 border-orange-500">
                    <img src={selectedProduct.image} alt="" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Product Details */}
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

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={handleAddToCartFromModal}
                    className="flex-1 bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart ({quantity})
                  </button>
                </div>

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

export default GrabNewLook;
