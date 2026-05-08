import { useState } from 'react';
import { Mail, CheckCircle, XCircle, Instagram } from 'lucide-react';
import { PaymentModal } from '../components/PaymentModal';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [showCartWarning, setShowCartWarning] = useState(false);
  
  const { totalPrice, totalItems } = useCart();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setError('Please enter a valid email address');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Direct API call to backend newsletter endpoint
      const response = await axios.post(`${API_URL}/newsletter/subscribe`, { email });
      
      if (response.data.success) {
        setIsSubscribed(true);
        setEmail('');
        
        // Show success message
        setTimeout(() => setIsSubscribed(false), 3000);
      }
    } catch (err: any) {
      console.error('Subscription error:', err);
      setError(err.response?.data?.message || 'Subscription failed. Please try again.');
      setTimeout(() => setError(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePaymentClick = (method: string) => {
    if (totalItems === 0 || totalPrice === 0) {
      setShowCartWarning(true);
      setTimeout(() => setShowCartWarning(false), 3000);
      return;
    }
    setSelectedPayment(method);
    setIsPaymentModalOpen(true);
  };

  const supportLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'FAQs', href: '#faqs' },
    { name: 'Size Guide', href: '#size-guide' },
    { name: 'Shipping & Returns', href: '#shipping' },
  ];

  const shopLinks = [
    { name: 'Dress', href: '#dress' },
    { name: 'Jumpsuit', href: '#jumpsuit' },
    { name: 'Two Piece', href: '#two-piece' },
    { name: 'Gown', href: '#gown' },
  ];

  const paymentMethods = [
    { 
      name: 'Visa',
      icon: (
        <svg className="w-8 h-5" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="780" height="500" fill="white"/>
          <path d="M293.2 348.73L326.4 150.86H379.5L346.3 348.73H293.2Z" fill="#00579F"/>
          <path d="M591.4 155.94C584.3 153.17 573.1 150.14 558.7 150.14C524.3 150.14 500 167.94 499.5 193.32C498.9 212.03 517 222.45 530.3 228.13C544.1 234.07 548.7 237.87 548.5 243.17C548.1 251.33 536.5 255.13 525.4 255.13C510.2 255.13 502.1 253.07 489.4 247.61L483.6 245.05L477.3 282.29C487.7 286.89 507.4 291.03 527.6 291.56C563.9 291.56 587.5 274.04 588.3 246.99C588.7 232.09 579.8 220.6 561.1 211.21C549.4 205.49 542.3 201.44 542.6 195.68C542.6 190.42 550.3 184.96 566.5 184.96C580.1 184.69 590.1 187.73 597.3 190.67L601.8 192.74L608.3 155.94H591.4Z" fill="#00579F"/>
          <path d="M692.6 150.86H648.8C638.3 150.86 630.4 153.81 625.8 164.49L540.1 348.73H600.5C600.5 348.73 610.4 322.92 612.6 317.16H654.1C656.1 327.21 662.8 348.73 662.8 348.73H715.9L669.6 150.86H692.6ZM630.6 282.82C634.2 273.34 647.7 238.25 647.7 238.25C647.1 239.27 650.3 230.99 652 223.66L655.5 239.77C655.5 239.77 667.7 293.84 670.2 304.56H633.8C632.2 294.35 630.6 282.82 630.6 282.82Z" fill="#00579F"/>
          <path d="M251.5 150.86L201.3 284.46L195.7 257.78C186.7 229.38 158.2 198.63 126.7 183.22L173.7 346.61H229.7L313.1 150.86H251.5Z" fill="#00579F"/>
          <path d="M130.3 150.86H42.9L42 155.62C110.1 171.92 155.1 211.21 181.3 258.55L161.2 163.48C158.7 154.09 150.3 151.38 130.3 150.86Z" fill="#FAA61A"/>
        </svg>
      )
    },
    { 
      name: 'Mastercard',
      icon: (
        <svg className="w-8 h-5" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="780" height="500" fill="white"/>
          <circle cx="330" cy="250" r="160" fill="#EB001B"/>
          <circle cx="450" cy="250" r="160" fill="#F79E1B"/>
          <path d="M390 336C437.5 336 476 297.5 476 250C476 202.5 437.5 164 390 164C342.5 164 304 202.5 304 250C304 297.5 342.5 336 390 336Z" fill="#FF5F00"/>
        </svg>
      )
    },
    { 
      name: 'Verve',
      icon: (
        <svg className="w-8 h-5" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="780" height="500" fill="white"/>
          <path d="M200 170H580V330H200V170Z" fill="#ED1C24"/>
          <path d="M260 250C260 210 290 180 330 170V330C290 320 260 290 260 250Z" fill="#004B87"/>
          <path d="M520 250C520 290 490 320 450 330V170C490 180 520 210 520 250Z" fill="#004B87"/>
        </svg>
      )
    },
    { 
      name: 'American Express',
      icon: (
        <svg className="w-8 h-5" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="780" height="500" fill="#016FD0"/>
          <path d="M130 200H650V300H130V200Z" fill="white"/>
          <path d="M180 250L200 230L220 250L200 270L180 250Z" fill="#016FD0"/>
          <path d="M280 235H260V265H280C295 265 300 255 300 250C300 245 295 235 280 235Z" fill="#016FD0"/>
          <path d="M340 235H320V265H340V235Z" fill="#016FD0"/>
          <path d="M380 235H360V265H380V235Z" fill="#016FD0"/>
          <path d="M440 250L420 230L400 250L420 270L440 250Z" fill="#016FD0"/>
          <path d="M500 250C500 255 495 265 480 265H460V235H480C495 235 500 245 500 250Z" fill="#016FD0"/>
          <path d="M560 250L540 230L520 250L540 270L560 250Z" fill="#016FD0"/>
        </svg>
      )
    },
    { 
      name: 'PayPal',
      icon: (
        <svg className="w-8 h-5" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="780" height="500" fill="#EEEEEE"/>
          <path d="M380 180H310C305 180 300 185 300 190L270 340C270 345 275 350 280 350H330C335 350 340 345 340 340L350 290C350 285 355 280 360 280H390C440 280 470 250 480 200C485 180 470 180 440 180H380Z" fill="#253B80"/>
          <path d="M450 180H520C525 180 530 185 530 190L500 340C500 345 495 350 490 350H440C435 350 430 345 430 340L440 290C440 285 445 280 450 280H480C530 280 560 250 570 200C575 180 560 180 530 180H450Z" fill="#179BD7"/>
        </svg>
      )
    },
    { 
      name: 'Apple Pay',
      icon: (
        <svg className="w-8 h-5" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="780" height="500" fill="black"/>
          <path d="M390 180C385 180 380 185 380 190V310C380 315 385 320 390 320H410C415 320 420 315 420 310V190C420 185 415 180 410 180H390Z" fill="white"/>
          <path d="M360 200C355 200 350 205 350 210V290C350 295 355 300 360 300H370C375 300 380 295 380 290V210C380 205 375 200 370 200H360Z" fill="white"/>
          <path d="M330 220C325 220 320 225 320 230V270C320 275 325 280 330 280H340C345 280 350 275 350 270V230C350 225 345 220 340 220H330Z" fill="white"/>
        </svg>
      )
    }
  ];

  return (
    <>
      <footer className="bg-dark text-white">
        <div className="border-b border-dark-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center max-w-xl mx-auto">
              <div className="flex justify-center mb-4">
                <Mail className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-3">
                Want Style Ideas and Treats?
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                Subscribe to our newsletter and get 10% off your first order + exclusive updates!
              </p>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address *"
                    className="w-full px-6 py-4 bg-dark-100 text-white placeholder-gray-400 border border-dark-200 focus:border-orange-500 focus:outline-none transition-colors rounded-lg"
                    required
                    disabled={isLoading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-medium transition-colors rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Subscribing...
                    </>
                  ) : isSubscribed ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Subscribed!
                    </>
                  ) : (
                    'Subscribe Now'
                  )}
                </button>
              </form>
              
              {/* Error Message */}
              {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-center gap-2">
                  <XCircle className="w-4 h-4 text-red-400" />
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}
              
              {/* Success Note */}
              <p className="text-gray-500 text-xs mt-4">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="mb-6">
                <div className="flex items-center">
                  <span className="text-4xl font-serif font-bold text-black">F</span>
                  <span className="text-xs font-sans text-orange-500 mx-0.5 -mt-2">CU</span>
                  <span className="text-4xl font-serif font-bold text-black">B</span>
                </div>
                <p className="text-[10px] tracking-[0.3em] text-gray-400 uppercase -mt-1">
                  First Class Unique Boutique
                </p>
              </div>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/f_class_boutique" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Instagram" 
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-600/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
                >
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </a>
                <a 
                  href="https://www.tiktok.com/@firstclassunique" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="TikTok" 
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-600/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.11 8.11 0 01-1.89-1.41c-.01 3.53 0 7.06-.01 10.58-.02 1.67-.43 3.38-1.46 4.73-1.03 1.37-2.58 2.26-4.25 2.52-1.71.27-3.49-.02-4.9-.99-1.43-.97-2.41-2.52-2.74-4.2-.33-1.7-.07-3.48.74-4.99.81-1.53 2.21-2.67 3.86-3.14 1.25-.36 2.58-.33 3.81.08V12c-1.34-.35-2.83-.22-4.04.55-1.22.77-2 2.14-2.06 3.58-.06 1.44.6 2.87 1.71 3.79 1.12.92 2.68 1.19 4.07.72 1.4-.47 2.45-1.71 2.71-3.16.14-1.03.11-2.07.12-3.11V0z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Support</h4>
              <ul className="space-y-3">
                {supportLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-orange-500 transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Shop</h4>
              <ul className="space-y-3">
                {shopLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-orange-500 transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-6">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-2 sm:gap-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span className="text-xs sm:text-sm">Lagos, Nigeria</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <a href="mailto:uniqueboutiquefirstclass@gmail.com" className="text-xs sm:text-sm hover:text-orange-500 transition-colors break-all">
                    uniqueboutiquefirstclass@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span className="text-xs sm:text-sm">+234 813 669 0161</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-gray-400 text-sm">
                © 2026 All rights reserved. First Class Unique Boutique
              </p>
              
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.name}
                      onClick={() => handlePaymentClick(method.name)}
                      className="bg-white/10 backdrop-blur-sm rounded-md px-3 py-2 border border-white/10 hover:border-orange-500/50 transition-all hover:scale-105 cursor-pointer"
                      title={`Pay with ${method.name}`}
                    >
                      {method.icon}
                    </button>
                  ))}
                </div>
                {showCartWarning && (
                  <p className="text-orange-400 text-xs animate-pulse">
                    Your cart is empty. Please add items before proceeding to payment.
                  </p>
                )}
              </div>
            </div>
            
            <div className="text-center mt-4">
              <p className="text-gray-500 text-xs flex items-center justify-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                100% Secure Checkout • SSL Encrypted
              </p>
            </div>
          </div>
        </div>
      </footer>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        selectedMethod={selectedPayment || ''}
        totalAmount={totalPrice}
      />
    </>
  );
};

export default Footer;