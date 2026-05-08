import { ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const featuredProducts = [
  {
    id: 1,
    name: 'Long-sleeve Dress with Front Rush',
    image: '/images/product-black-dress.jpg',
    originalPrice: 25000,
    salePrice: 20000,
    hasSale: true,
    category: 'Dress',
  },
  {
    id: 2,
    name: 'Pink Slash Neck Bodycon Dress',
    image: '/images/product-pink-dress.jpg',
    originalPrice: 25000,
    salePrice: 22500,
    hasSale: true,
    category: 'Dress',
  },
];

const FeaturedProducts = () => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.hasSale ? product.salePrice : product.originalPrice,
      quantity: 1,
      image: product.image,
      category: product.category,
    });
    // Optional: Show success notification
    alert(`${product.name} added to cart!`);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="relative group bg-white overflow-hidden shadow-product hover:shadow-card transition-all duration-500"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Product Image */}
              <div className="relative h-[500px] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Sale Badge */}
                {product.hasSale && (
                  <div className="absolute top-4 right-4 w-20 h-20 bg-orange-500 rounded-full flex flex-col items-center justify-center text-white shadow-lg animate-scale-in">
                    <span className="text-xs line-through opacity-80">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-lg font-bold">
                      {formatPrice(product.salePrice)}
                    </span>
                  </div>
                )}

                {/* Hover Overlay with Add to Cart Button */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="bg-white text-gray-900 px-6 py-3 font-medium hover:bg-orange-500 hover:text-white transition-colors transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 text-center bg-white">
                <h3 className="text-xl font-medium text-gray-900 mb-4 group-hover:text-orange-500 transition-colors">
                  {product.name}
                </h3>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="inline-flex items-center gap-2 text-gray-700 hover:text-orange-500 font-medium transition-colors group/link"
                >
                  Buy Now
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;