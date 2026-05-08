import { useState, useEffect } from 'react';
import TopBar from './sections/TopBar';
import Header from './sections/Header';
import HeroSlider from './sections/HeroSlider';
import ShopByCategory from './sections/ShopByCategory';
import FeaturedProducts from './sections/FeaturedProducts';
import NewArrivals from './sections/NewArrivals';
import PopularProducts from './sections/PopularProducts';
import GrabNewLook from './sections/GrabNewLook';
import Testimonials from './sections/Testimonials';
import TrustBadges from './sections/TrustBadges';
import Footer from './sections/Footer';
import ChatWidget from './sections/ChatWidget';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-serif text-gray-800">FIRST CLASS UNIQUE BOUTIQUE</h2>
          <p className="text-orange-500 mt-2">where luxury meets comfort...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Header />
      <main>
        <HeroSlider />
        <ShopByCategory />
        <FeaturedProducts />
        <NewArrivals />
        <PopularProducts />
        <GrabNewLook />
        <Testimonials />
        <TrustBadges />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;
