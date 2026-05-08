import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, ShoppingBag, Package, Truck, HelpCircle, User, Phone, Mail, Clock, CheckCircle, Star, ThumbsUp } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  options?: string[];
  productId?: number;
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "👋 Hi there! I'm your virtual assistant at **First Class Unique Boutique**. How can I help you today?",
      isBot: true,
      timestamp: new Date(),
      options: ["📦 Track Order", "🛍️ Browse Products", "❓ FAQ", "📞 Contact Support", "💰 Check Prices", "🚚 Shipping Info"]
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [userContext, setUserContext] = useState({
    name: '',
    email: '',
    orderNumber: '',
    lastInteraction: new Date()
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Product database for real recommendations
  const products = [
    { id: 1, name: "Elegant Ankara Gown", price: "₦25,000", category: "Dresses", image: "ankara-gown.jpg", inStock: true },
    { id: 2, name: "Classic Men's Agbada", price: "₦45,000", category: "Men's Wear", inStock: true },
    { id: 3, name: "Premium Leather Bag", price: "₦35,000", category: "Accessories", inStock: true },
    { id: 4, name: "Designer High Heels", price: "₦18,000", category: "Shoes", inStock: false },
    { id: 5, name: "Gold Plated Necklace", price: "₦12,000", category: "Jewelry", inStock: true },
  ];

  // Smart response system
  const getSmartResponse = async (userMessage: string): Promise<string | string[]> => {
    const msg = userMessage.toLowerCase();
    
    // Order tracking
    if (msg.includes('track') || msg.includes('order') || msg.includes('where is my order')) {
      if (userContext.orderNumber) {
        return `🔍 Let me check order #${userContext.orderNumber} for you...\n\n**Status:** Processing\n**Estimated Delivery:** 3-5 business days\n**Last Update:** Package being prepared\n\nWould you like real-time updates via SMS?`;
      }
      return "I'd be happy to track your order! Please provide your **order number** (e.g., FCUB-12345).";
    }
    
    // Product recommendations
    if (msg.includes('recommend') || msg.includes('suggest') || msg.includes('what should i buy')) {
      return "🎯 Based on trending items, I recommend:\n\n• **Elegant Ankara Gown** - ₦25,000 (Best Seller)\n• **Classic Men's Agbada** - ₦45,000 (Limited Stock)\n• **Premium Leather Bag** - ₦35,000 (Customer Favorite)\n\nWould you like more details about any of these?";
    }
    
    // Price check
    if (msg.includes('price') || msg.includes('how much') || msg.includes('cost')) {
      return "💰 **Popular Items & Prices:**\n\n• Ankara Gowns: ₦15,000 - ₦35,000\n• Agbada: ₦40,000 - ₦80,000\n• Footwear: ₦10,000 - ₦25,000\n• Bags: ₦20,000 - ₦50,000\n• Jewelry: ₦5,000 - ₦15,000\n\nWhat specific item are you interested in?";
    }
    
    // Shipping info
    if (msg.includes('shipping') || msg.includes('delivery') || msg.includes('how long')) {
      return "🚚 **Shipping Information:**\n\n• **Lagos:** 1-2 business days\n• **Other States:** 3-5 business days\n• **Delivery Fee:** ₦2,000 - ₦5,000\n• **Free Shipping:** Orders over ₦50,000\n\nNeed express delivery? Reply with 'EXPRESS' for same-day options!";
    }
    
    // Payment questions
    if (msg.includes('pay') || msg.includes('payment') || msg.includes('card')) {
      return "💳 **Payment Methods:**\n\n✅ ATM Card (Visa, Mastercard, Verve)\n✅ Bank Transfer\n✅ USSD Banking\n✅ POS on Delivery (Selected areas)\n✅ Installment Payment (Pay in 3)\n\nAll payments are 100% secure!";
    }
    
    // Returns & Exchange
    if (msg.includes('return') || msg.includes('exchange') || msg.includes('refund')) {
      return "🔄 **Returns & Exchange Policy:**\n\n• 7-day return window\n• Items must be unworn with tags\n• Free exchange for size issues\n• Refunds within 5-7 business days\n\nWould you like to initiate a return?";
    }
    
    // Size guide
    if (msg.includes('size') || msg.includes('fit')) {
      return "📏 **Size Guide:**\n\n**Women (Dresses):**\n• S (8-10), M (12-14), L (16-18), XL (20-22)\n\n**Men (Agbada):**\n• S (38-40), M (42-44), L (46-48), XL (50-52)\n\nNeed help with sizing? Describe your measurements and I'll recommend the perfect fit!";
    }
    
    // Contact support
    if (msg.includes('agent') || msg.includes('human') || msg.includes('speak') || msg.includes('talk')) {
      return "📞 **Connect with a real agent:**\n\n• **Call:** +234 123 456 7890 (9am-6pm)\n• **WhatsApp:** +234 123 456 7890\n• **Email:** support@fcuboutique.com\n• **Response time:** < 1 hour\n\nWould you like me to take a message for you?";
    }
    
    // Compliment/Positive feedback
    if (msg.includes('thank') || msg.includes('good') || msg.includes('great') || msg.includes('love')) {
      return "🎉 You're very welcome! Thank you for shopping with First Class Unique Boutique. ⭐️⭐️⭐️⭐️⭐️\n\nIs there anything else I can help you with today?";
    }
    
    // Complaint
    if (msg.includes('bad') || msg.includes('terrible') || msg.includes('angry') || msg.includes('problem')) {
      return "😟 I'm really sorry to hear that. This isn't the experience we want for you. Please share your order number and issue, and I'll escalate this to our customer service manager immediately!";
    }
    
    // Default - collect user info for follow-up
    return "Thanks for reaching out! To better assist you, could you please share:\n\n• Your **order number** (if any)\n• What you need help with\n\nAlternatively, click one of the options below or type 'agent' to speak with a human.";
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: message,
      isBot: false,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    
    // Check if message contains order number
    const orderMatch = message.match(/FCUB-\d{5}/i);
    if (orderMatch) {
      setUserContext(prev => ({ ...prev, orderNumber: orderMatch[0] }));
    }
    
    // Show typing indicator
    setIsTyping(true);
    
    // Get smart response
    setTimeout(async () => {
      const response = await getSmartResponse(message);
      const botResponse: Message = {
        id: Date.now() + 1,
        text: typeof response === 'string' ? response : response.join('\n'),
        isBot: true,
        timestamp: new Date(),
        options: typeof response === 'string' && response.includes("order number") ? [] : ["Track Order", "View Products", "Contact Agent", "Close Chat"]
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 800);
  };

  const handleOptionClick = (option: string) => {
    setMessage(option);
    handleSend(new Event('submit') as any);
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-2xl transition-all duration-300 group animate-bounce"
        >
          {/* Pulse Rings */}
          <span className="absolute inset-0 rounded-full bg-orange-500 opacity-75 animate-ping"></span>
          <span className="absolute inset-0 rounded-full bg-orange-500 opacity-40 animate-pulse"></span>
          
          {/* Chat Icon */}
          <MessageCircle className="w-7 h-7 relative z-10" />
          
          {/* Live Badge */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
          
          {/* We Are Here Text with Animation */}
          <div className="absolute -top-12 right-0 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap animate-bounce shadow-lg">
            💬 We're Live!
            <div className="absolute bottom-0 right-5 translate-y-1/2 rotate-45 w-2 h-2 bg-orange-500"></div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-96 md:w-[450px] bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-900 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-bold text-lg">First Class Unique Boutique</h4>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      Online
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Usually replies in mins
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-[500px] overflow-y-auto p-4 bg-gradient-to-b from-gray-50 to-white">
            {messages.map((msg) => (
              <div key={msg.id} className={`mb-4 animate-fade-in`}>
                <div className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] ${msg.isBot ? 'mr-auto' : 'ml-auto'}`}>
                    {/* Message Bubble */}
                    <div
                      className={`p-3 rounded-2xl ${
                        msg.isBot
                          ? 'bg-white border border-gray-200 rounded-tl-none shadow-sm'
                          : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-tr-none shadow-md'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    
                    {/* Timestamp */}
                    <p className={`text-xs text-gray-400 mt-1 ${msg.isBot ? 'text-left' : 'text-right'}`}>
                      {getTimeAgo(msg.timestamp)}
                    </p>
                    
                    {/* Quick Options */}
                    {msg.options && msg.options.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {msg.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleOptionClick(option)}
                            className="text-xs bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-600 px-3 py-1.5 rounded-full transition-colors"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start mb-4">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none p-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Buttons */}
          <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button onClick={() => handleOptionClick("Track Order")} className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs hover:border-orange-300 hover:text-orange-600 transition-colors whitespace-nowrap">
                <Package className="w-3 h-3" />
                Track Order
              </button>
              <button onClick={() => handleOptionClick("Check Prices")} className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs hover:border-orange-300 hover:text-orange-600 transition-colors whitespace-nowrap">
                <ShoppingBag className="w-3 h-3" />
                Check Prices
              </button>
              <button onClick={() => handleOptionClick("Shipping Info")} className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs hover:border-orange-300 hover:text-orange-600 transition-colors whitespace-nowrap">
                <Truck className="w-3 h-3" />
                Shipping
              </button>
              <button onClick={() => handleOptionClick("FAQ")} className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs hover:border-orange-300 hover:text-orange-600 transition-colors whitespace-nowrap">
                <HelpCircle className="w-3 h-3" />
                FAQ
              </button>
            </div>
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here... 🤔"
                className="flex-1 px-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder:text-gray-400"
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-center text-gray-400 mt-3">
              💬 Typically replies in minutes • We're here 9am-6pm
            </p>
          </form>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ChatWidget;