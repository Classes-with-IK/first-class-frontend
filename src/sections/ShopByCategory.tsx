import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const categories = [
  { id: 1, name: 'Dress', count: 15, image: '/images/product-black-dress.jpg', link: 'dress' },
  { id: 2, name: 'Two Piece', count: 11, image: '/images/category-two-piece.jpg', link: 'two-piece' },
  { id: 3, name: 'Gown', count: 2, image: '/images/category-gown.jpg', link: 'gown' },
  { id: 4, name: 'Shape Wear', count: 2, image: '/images/category-shapewear.jpg', link: 'shape-wear' },
  { id: 5, name: 'Jeans', count: 8, image: '/images/category-jeans.jpg', link: 'jeans' },
  { id: 6, name: 'Jumpsuit', count: 5, image: '/images/product-romper.jpg', link: 'jumpsuit' },
  { id: 7, name: 'Mens', count: 5, image: '/images/navy-suit.png', link: 'mens' },
  { id: 7, name: 'Accessories', count: 5, image: '/images/classic-watch.png', link: 'watch' },
];

const ShopByCategory = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollability, 300);
    }
  };

  const handleCategoryClick = (categoryName: string, e: React.MouseEvent) => {
    e.preventDefault();
    
    // Find the products section
    const productsSection = document.getElementById('products-section');
    const newArrivalsSection = document.getElementById('new-arrivals');
    const popularSection = document.getElementById('popular');
    
    // Scroll to products section
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (newArrivalsSection) {
      newArrivalsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (popularSection) {
      popularSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Store selected category in localStorage to filter products
    localStorage.setItem('selectedCategory', categoryName);
    
    // Dispatch custom event for product components to listen to
    window.dispatchEvent(new CustomEvent('categorySelected', { detail: categoryName }));
    
    // Optional: Show a notification
    const notification = document.createElement('div');
    notification.textContent = `Showing ${categoryName} products`;
    notification.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 2000);
  };

  return (
    <section className="py-16 bg-white" id="shop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-gray-900 mb-12">
          Shop by Category
        </h2>

        {/* Category Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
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

          {/* Categories Container */}
          <div
            ref={scrollRef}
            onScroll={checkScrollability}
            className="flex gap-6 overflow-x-auto hide-scrollbar scroll-smooth pb-4"
          >
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={(e) => handleCategoryClick(category.name, e)}
                className="flex-shrink-0 group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative w-48 h-64 overflow-hidden rounded-lg shadow-md">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                      Shop Now →
                    </span>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-gray-900 font-medium group-hover:text-orange-500 transition-colors">
                    {category.name}
                    <span className="text-gray-500 ml-1">({category.count})</span>
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;