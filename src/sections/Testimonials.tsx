import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Pause, Play } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    text: "I made an order of a two piece and a jumper. They were both of high quality and their designs were spot on. Didn't have to wait long for the items. Excellent service, friendly and helpful staff. Will be using for any future requirements and will recommend to anyone.",
    author: 'Blessing Charles',
    date: '24 February 2025',
    rating: 5,
    location: 'Lagos, Nigeria',
  },
  {
    id: 2,
    text: "First Class Unique Boutique exceeded my expectations! The quality of the dresses is amazing, and the fit is perfect. Their customer service team was so helpful in helping me choose the right size. I'll definitely be shopping here again!",
    author: 'Amara Johnson',
    date: '15 March 2025',
    rating: 5,
    location: 'Abuja, Nigeria',
  },
  {
    id: 3,
    text: "I've been shopping at First Class Unique Boutique for over a year now and they never disappoint. The attention to detail in their clothing is remarkable. Fast delivery and beautiful packaging make every purchase feel special.",
    author: 'Chioma Williams',
    date: '8 April 2025',
    rating: 5,
    location: 'Port Harcourt, Nigeria',
  },
  {
    id: 4,
    text: "Absolutely love my new dress! The fabric is premium quality and the fit is true to size. Shipping was super fast and the customer service team was very responsive. Highly recommend First Class Unique Boutique to anyone looking for quality fashion.",
    author: 'Sarah Okafor',
    date: '12 May 2025',
    rating: 5,
    location: 'Enugu, Nigeria',
  },
  {
    id: 5,
    text: "Best boutique experience ever! The staff helped me choose the perfect outfit for my sister's wedding. The dress arrived on time and looked even better than the pictures. Thank you for making me look stunning on that special day!",
    author: 'Tolu Adebayo',
    date: '3 June 2025',
    rating: 5,
    location: 'Ibadan, Nigeria',
  },
  {
    id: 6,
    text: "I was skeptical about ordering online at first, but First Class Unique Boutique proved me wrong. The quality is amazing, and the prices are very reasonable. Their return policy is also very customer-friendly. Will definitely be a repeat customer!",
    author: 'Ngozi Eze',
    date: '18 June 2025',
    rating: 5,
    location: 'Benin City, Nigeria',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-slide functionality - Fixed NodeJS.Timeout error
  useEffect(() => {
    let interval: number | undefined;
    
    if (isAutoPlaying) {
      interval = window.setInterval(() => {
        nextTestimonial();
      }, 5000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isAutoPlaying, currentIndex]);

  // Pause auto-slide when user interacts
  const handleManualNavigation = (callback: () => void) => {
    setIsAutoPlaying(false);
    callback();
    // Resume auto-slide after 10 seconds of inactivity
    setTimeout(() => {
      setIsAutoPlaying(true);
    }, 10000);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 50) {
      handleManualNavigation(nextTestimonial);
    }
    
    if (touchStart - touchEnd < -50) {
      handleManualNavigation(prevTestimonial);
    }
  };

  const currentTestimonial = testimonials[currentIndex];

  const renderStars = (rating: number) => {
    return (
      <div className="flex justify-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 fill-gray-300'}`}
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm text-orange-500 uppercase tracking-widest mb-2 font-semibold">
            TESTIMONIALS
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
        </div>

        <div 
          className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 transition-all duration-500"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="absolute top-4 right-4 z-10 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
            aria-label={isAutoPlaying ? 'Pause auto-slide' : 'Play auto-slide'}
          >
            {isAutoPlaying ? (
              <Pause className="w-4 h-4 text-gray-600" />
            ) : (
              <Play className="w-4 h-4 text-gray-600" />
            )}
          </button>

          <button
            onClick={() => handleManualNavigation(prevTestimonial)}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow-md text-gray-400 hover:text-orange-500 hover:border-orange-500 transition-all duration-300 z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleManualNavigation(nextTestimonial)}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow-md text-gray-400 hover:text-orange-500 hover:border-orange-500 transition-all duration-300 z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center mb-6">
            <div className="bg-orange-100 p-3 rounded-full">
              <Quote className="w-8 h-8 text-orange-500" />
            </div>
          </div>

          {renderStars(currentTestimonial.rating)}

          <div className="text-center animate-fade-in">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
              &quot;{currentTestimonial.text}&quot;
            </p>
            
            <div className="mb-2">
              <span className="font-bold text-gray-900 text-lg">{currentTestimonial.author}</span>
            </div>
            
            <div className="text-gray-500 space-y-1">
              {currentTestimonial.location && (
                <p className="text-sm">📍 {currentTestimonial.location}</p>
              )}
              <p className="text-sm">📅 {currentTestimonial.date}</p>
            </div>
          </div>

          <div className="mt-8 max-w-md mx-auto">
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-300 ease-linear"
                style={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">
              {currentIndex + 1} of {testimonials.length}
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleManualNavigation(() => setCurrentIndex(index))}
              className={`transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 h-2 bg-orange-500 rounded-full'
                  : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {isAutoPlaying && (
          <div className="flex justify-center mt-6">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Auto-playing</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;