import { Truck, ChevronDown } from 'lucide-react';

// Custom TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.11 8.11 0 01-1.89-1.41c-.01 3.53 0 7.06-.01 10.58-.02 1.67-.43 3.38-1.46 4.73-1.03 1.37-2.58 2.26-4.25 2.52-1.71.27-3.49-.02-4.9-.99-1.43-.97-2.41-2.52-2.74-4.2-.33-1.7-.07-3.48.74-4.99.81-1.53 2.21-2.67 3.86-3.14 1.25-.36 2.58-.33 3.81.08V12c-1.34-.35-2.83-.22-4.04.55-1.22.77-2 2.14-2.06 3.58-.06 1.44.6 2.87 1.71 3.79 1.12.92 2.68 1.19 4.07.72 1.4-.47 2.45-1.71 2.71-3.16.14-1.03.11-2.07.12-3.11V0z"/>
  </svg>
);

// Custom Instagram Icon Component
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.44.41a4.09 4.09 0 011.52.99 4.09 4.09 0 01.99 1.52c.17.47.36 1.27.41 2.44.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.41 2.44a4.09 4.09 0 01-.99 1.52 4.09 4.09 0 01-1.52.99c-.47.17-1.27.36-2.44.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.44-.41a4.09 4.09 0 01-1.52-.99 4.09 4.09 0 01-.99-1.52c-.17-.47-.36-1.27-.41-2.44C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.97.41-2.44a4.09 4.09 0 01.99-1.52 4.09 4.09 0 011.52-.99c.47-.17 1.27-.36 2.44-.41C8.42 2.17 8.8 2.16 12 2.16zm0-2.16C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a6.2 6.2 0 00-2.25 1.46A6.2 6.2 0 00.43 4.34C.13 5.1.06 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a6.2 6.2 0 001.46 2.25 6.2 6.2 0 002.25 1.46c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a6.2 6.2 0 002.25-1.46 6.2 6.2 0 001.46-2.25c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a6.2 6.2 0 00-1.46-2.25 6.2 6.2 0 00-2.25-1.46C16.45.33 15.57.13 14.3.07 13.02.01 12.61 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zm0 10.16a4 4 0 110-8 4 4 0 010 8zm6.41-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/>
  </svg>
);

const TopBar = () => {
  return (
    <div className="bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-10 text-sm">
          {/* Left Side */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-600">
              <Truck className="w-4 h-4" />
              <span className="font-medium">DOORSTEP DELIVERY</span>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-gray-600 cursor-pointer hover:text-orange-500 transition-colors">
              <span className="font-medium">NGN</span>
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4">
              <a href="#" className="text-gray-600 hover:text-orange-500 transition-colors">
                Shipping & Returns
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-500 transition-colors">
                FAQs
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href="https://www.instagram.com/f_class_boutique" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram" 
                className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300 group"
              >
                <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 group-hover:text-white" />
              </a>
              <a 
                href="https://www.tiktok.com/@firstclassunique" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="TikTok" 
                className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300 group"
              >
                <TikTokIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;