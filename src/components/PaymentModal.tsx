import { useState } from 'react';
import { X, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const PaymentModal = ({ isOpen, onClose, selectedMethod, totalAmount }: any) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { user, token } = useAuth();
  const { cartItems, clearCart } = useCart();

  if (!isOpen) return null;

  const initializePayment = async () => {
    setIsProcessing(true);

    try {
      const authToken = token || localStorage.getItem('token');
      
      if (!authToken) {
        alert('Please login to continue');
        window.location.href = '/login';
        return;
      }
      
      const config = {
        headers: { Authorization: `Bearer ${authToken}` }
      };

      // ✅ FIX: Convert product IDs to strings to avoid MongoDB ObjectId error
      const orderData = {
        user: user?.id,
        orderItems: cartItems.map((item: any) => ({
          product: String(item.id), // Convert to string to fix ObjectId error
          name: String(item.name),
          price: Number(item.price),
          quantity: Number(item.quantity),
          size: String(item.size || ''),
          color: String(item.color || ''),
          image: String(item.image || ''),
        })),
        shippingAddress: {
          address: String(user?.address?.street || 'No address provided'),
          city: String(user?.address?.city || 'Lagos'),
          state: String(user?.address?.state || 'Lagos'),
          postalCode: String(user?.address?.postalCode || '100001'),
          country: 'Nigeria',
        },
        paymentMethod: 'PayStack',
        itemsPrice: Number(totalAmount),
        shippingPrice: 0,
        totalPrice: Number(totalAmount),
      };

      console.log('📦 Sending order data:', JSON.stringify(orderData, null, 2));

      const orderResponse = await axios.post(`${API_URL}/orders`, orderData, config);
      
      console.log('✅ Order created:', orderResponse.data);
      
      const order = orderResponse.data.order;

      const paymentResponse = await axios.post(`${API_URL}/payment/initialize`, {
        email: user?.email,
        amount: Number(totalAmount),
        orderId: order._id,
      }, config);

      console.log('💳 Payment response:', paymentResponse.data);

      if (paymentResponse.data.success && paymentResponse.data.data?.data?.authorization_url) {
        console.log('🔗 Redirecting to Paystack...');
        window.location.href = paymentResponse.data.data.data.authorization_url;
      } else {
        throw new Error('No authorization URL received');
      }
    } catch (error: any) {
      console.error('❌ Payment error:', error);
      console.error('Error response:', error.response?.data);
      
      const errorMessage = error.response?.data?.message || error.response?.data?.details || error.message || 'Payment initialization failed';
      alert(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="bg-gradient-to-r from-orange-500 to-orange-700 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Complete Payment</h2>
            <button onClick={onClose} className="text-white hover:bg-white/20 p-2 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-white/90 mt-2">
            Total Amount: <span className="font-bold">₦{totalAmount.toLocaleString()}</span>
          </p>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-gray-700 text-sm">
                You will be redirected to Paystack to complete your payment securely.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
              <Lock className="w-4 h-4" />
              <span>Your payment information is encrypted and secure</span>
            </div>

            <button
              onClick={initializePayment}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-orange-600 hover:to-orange-700 transition-all disabled:opacity-50 shadow-lg"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                `Pay ₦${totalAmount.toLocaleString()} with Paystack`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};