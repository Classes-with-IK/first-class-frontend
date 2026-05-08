// src/sections/Header.tsx
import { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  ChevronDown, 
  Menu, 
  X,
  LogIn,
  UserPlus,
  Heart,
  Package,
  LogOut,
  XCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { SignInModal } from '../components/SignInModal';
import { RegisterModal } from '../components/RegisterModal';
import { WishlistModal } from '../components/WishlistModal';
import { OrderListModal } from '../components/OrderListModal';
import { CartModal } from '../components/CartModal';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  
  // Modal states
  const [activeModal, setActiveModal] = useState<'signin' | 'register' | 'wishlist' | 'orders' | null>(null);
  
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const searchRef = useRef<HTMLDivElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close account dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(event.target as Node)) {
        setIsAccountDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search products (mock search - replace with actual API call)
  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Mock search results - replace with actual API call
    const mockProducts = [
      { id: 1, name: 'Black Bodycon Dress', price: 19500, category: 'Dress', image: '/images/product-black-dress.jpg' },
      { id: 2, name: 'Blue Evening Gown', price: 55000, category: 'Gown', image: '/images/product-blue-dress.jpg' },
      { id: 3, name: 'Black Jean Trousers', price: 70000, category: 'Jeans', image: '/images/product-black-jeans.jpg' },
      { id: 4, name: 'Brown Halterneck Gown', price: 30000, category: 'Gown', image: '/images/product-brown-gown.jpg' },
      { id: 5, name: 'Casual Black Romper', price: 30000, category: 'Jumpsuit', image: '/images/product-romper.jpg' },
      { id: 6, name: 'Pink Bodycon Dress', price: 32000, category: 'Dress', image: '/images/product-pink-dress.jpg' },
      { id: 7, name: 'Magenta Sleeveless Blazer', price: 50000, category: 'Two Piece', image: '/images/product-magenta-two-piece.jpg' },
      { id: 8, name: 'Long-sleeve Dress with Front Rush', price: 20000, category: 'Dress', image: '/images/product-black-dress.jpg' },
    ];

    // Simulate API delay
    setTimeout(() => {
      const results = mockProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);
      setIsSearching(false);
    }, 500);
  };

  const handleAccountAction = (action: 'signin' | 'register' | 'wishlist' | 'orders') => {
    setIsAccountDropdownOpen(false);
    if ((action === 'wishlist' || action === 'orders') && !isAuthenticated) {
      setActiveModal('signin');
    } else {
      setActiveModal(action);
    }
  };

  const handleLogout = () => {
    logout();
    setIsAccountDropdownOpen(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: '#shop' },
    { name: 'About Us', href: '#about' },
  ];

  const accountMenuItems = isAuthenticated ? [
    { 
      id: 'wishlist', 
      label: 'My Wishlist', 
      icon: Heart, 
      onClick: () => handleAccountAction('wishlist')
    },
    { 
      id: 'orders', 
      label: 'My Orders', 
      icon: Package, 
      onClick: () => handleAccountAction('orders')
    },
    { 
      id: 'logout', 
      label: 'Sign Out', 
      icon: LogOut, 
      onClick: handleLogout,
      danger: true 
    },
  ] : [
    { 
      id: 'signin', 
      label: 'Sign In', 
      icon: LogIn, 
      onClick: () => handleAccountAction('signin')
    },
    { 
      id: 'register', 
      label: 'Create Account', 
      icon: UserPlus, 
      onClick: () => handleAccountAction('register')
    },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center flex-shrink-0">
              <div className="text-center">
                <div className="flex items-center justify-center">
                  <span className="text-3xl font-serif font-bold tracking-tight text-gray-900">F</span>
                  <span className="text-xs font-sans text-orange-500 mx-0.5 -mt-2">CU</span>
                  <span className="text-3xl font-serif font-bold tracking-tight text-gray-900">B</span>
                </div>
                <p className="text-[8px] tracking-[0.3em] text-gray-500 uppercase -mt-1 hidden sm:block">
                  First Class Unique Boutique
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-orange-500 font-medium transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* My Account Dropdown */}
              <div className="relative" ref={accountDropdownRef}>
                <button 
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                  className="hidden sm:flex items-center gap-1 text-gray-700 hover:text-orange-500 transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    {isAuthenticated ? `Hi, ${user?.firstName || 'User'}` : 'Account'}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isAccountDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isAccountDropdownOpen && (
                  <div 
                    className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fade-in z-50"
                  >
                    {isAuthenticated && (
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user?.firstName} {user?.lastName}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                      </div>
                    )}
                    
                    <div className="py-1">
                      {accountMenuItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={item.onClick}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                            item.danger 
                              ? 'text-red-600 hover:bg-red-50 hover:text-red-700' 
                              : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                          }`}
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Search Button and Search Bar */}
              <div className="relative" ref={searchRef}>
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className="p-2 text-gray-700 hover:text-orange-500 transition-colors hover:bg-gray-100 rounded-full"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>

                {/* Search Modal/Dropdown */}
                {isSearchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-[90vw] sm:w-96 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in z-50">
                    <div className="p-4">
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
                          placeholder="Search for products..."
                          className="w-full px-4 py-3 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition-all"
                          autoFocus
                        />
                        {searchQuery && (
                          <button
                            onClick={() => {
                              setSearchQuery('');
                              setSearchResults([]);
                            }}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        )}
                      </div>

                      {/* Search Results */}
                      <div className="mt-4 max-h-96 overflow-y-auto">
                        {isSearching ? (
                          <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
                            <p className="text-gray-500 mt-2">Searching...</p>
                          </div>
                        ) : searchQuery.length >= 2 && searchResults.length === 0 ? (
                          <div className="text-center py-8">
                            <p className="text-gray-500">No products found for "<span className="font-medium">{searchQuery}</span>"</p>
                          </div>
                        ) : searchResults.length > 0 ? (
                          <div className="space-y-3">
                            {searchResults.map((product) => (
                              <a
                                key={product.id}
                                href={`#product-${product.id}`}
                                className="flex gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors group cursor-pointer"
                                onClick={() => {
                                  setIsSearchOpen(false);
                                  setSearchQuery('');
                                  setSearchResults([]);
                                }}
                              >
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-16 h-16 object-cover rounded-lg"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                                  }}
                                />
                                <div className="flex-1">
                                  <h4 className="font-medium text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                                    {product.name}
                                  </h4>
                                  <p className="text-sm text-gray-500 mt-1">{product.category}</p>
                                  <p className="text-orange-500 font-semibold mt-1">{formatPrice(product.price)}</p>
                                </div>
                              </a>
                            ))}
                          </div>
                        ) : searchQuery.length >= 2 ? (
                          <div className="text-center py-8">
                            <p className="text-gray-500">Type to search...</p>
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <p className="text-gray-500">Search for dresses, gowns, jumpsuits and more...</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Cart */}
              <button 
                onClick={() => setIsCartModalOpen(true)}
                className="relative p-2 text-gray-700 hover:text-orange-500 transition-colors hover:bg-gray-100 rounded-full"
                aria-label="Shopping Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1 animate-pulse">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-gray-700 hover:text-orange-500 transition-colors rounded-lg hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-700 hover:text-orange-500 font-medium py-2 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                
                {/* Mobile Account Section */}
                <div className="border-t border-gray-100 pt-4 mt-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Account</p>
                  {accountMenuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        item.onClick();
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 py-2.5 text-sm transition-colors ${
                        item.danger 
                          ? 'text-red-600 hover:text-red-700' 
                          : 'text-gray-700 hover:text-orange-500'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Modals */}
      <SignInModal 
        isOpen={activeModal === 'signin'} 
        onClose={() => setActiveModal(null)}
        onSwitchToRegister={() => setActiveModal('register')}
      />
      <RegisterModal 
        isOpen={activeModal === 'register'} 
        onClose={() => setActiveModal(null)}
        onSwitchToSignIn={() => setActiveModal('signin')}
      />
      <WishlistModal 
        isOpen={activeModal === 'wishlist'} 
        onClose={() => setActiveModal(null)}
      />
      <OrderListModal 
        isOpen={activeModal === 'orders'} 
        onClose={() => setActiveModal(null)}
      />
      <CartModal
        isOpen={isCartModalOpen}
        onClose={() => setIsCartModalOpen(false)}
      />
    </>
  );
};

export default Header;