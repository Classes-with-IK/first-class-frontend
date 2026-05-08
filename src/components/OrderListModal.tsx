// src/components/OrderListModal.tsx
import { useState, useEffect } from 'react';
import { X, Package, ChevronRight, Loader2, Truck, CheckCircle, Clock, CreditCard, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

interface OrderItem {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  size?: string;
  color?: string;
  image?: string;
}

interface Order {
  id: number;
  orderNumber: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  totalAmount: number;
  shippingAddress: string;
  createdAt: string;
  paidAt?: string;
  transactionId?: string;
  items: OrderItem[];
}

interface OrderListModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Pending' },
  processing: { icon: Package, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Processing' },
  shipped: { icon: Truck, color: 'text-purple-600', bg: 'bg-purple-100', label: 'Shipped' },
  delivered: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Delivered' },
  cancelled: { icon: X, color: 'text-red-600', bg: 'bg-red-100', label: 'Cancelled' },
};

const paymentStatusConfig = {
  pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Payment Pending' },
  completed: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Payment Completed' },
  failed: { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Payment Failed' },
  refunded: { icon: CreditCard, color: 'text-gray-600', bg: 'bg-gray-100', label: 'Refunded' },
};

export function OrderListModal({ isOpen, onClose }: OrderListModalProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadOrders();
    }
  }, [isOpen]);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const response = await api.getOrders();
      // Handle both array response and { orders: [] } response
      const ordersData = Array.isArray(response) ? response : response.orders || [];
      setOrders(ordersData);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!isOpen) return null;

  // Order Detail View
  if (selectedOrder) {
    const StatusIcon = statusConfig[selectedOrder.status]?.icon || Clock;
    const PaymentIcon = paymentStatusConfig[selectedOrder.paymentStatus || 'pending']?.icon || Clock;
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-100">
            <button 
              onClick={() => setSelectedOrder(null)}
              className="p-2 -ml-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <div className="flex-1">
              <h2 className="text-lg font-serif font-bold text-gray-900">Order #{selectedOrder.orderNumber}</h2>
              <p className="text-sm text-gray-500">Placed on {formatDate(selectedOrder.createdAt)}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Status Badges Row */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${statusConfig[selectedOrder.status]?.bg || 'bg-gray-100'} ${statusConfig[selectedOrder.status]?.color || 'text-gray-600'}`}>
                <StatusIcon className="w-4 h-4" />
                <span className="font-medium">{statusConfig[selectedOrder.status]?.label || selectedOrder.status}</span>
              </div>
              
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${paymentStatusConfig[selectedOrder.paymentStatus || 'pending']?.bg || 'bg-gray-100'} ${paymentStatusConfig[selectedOrder.paymentStatus || 'pending']?.color || 'text-gray-600'}`}>
                <PaymentIcon className="w-4 h-4" />
                <span className="font-medium">{paymentStatusConfig[selectedOrder.paymentStatus || 'pending']?.label || selectedOrder.paymentStatus}</span>
              </div>
            </div>

            {/* Order Items */}
            <div className="space-y-4 mb-6">
              <h3 className="font-medium text-gray-900">Order Items</h3>
              {selectedOrder.items?.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.productName}</p>
                    <div className="flex gap-2 text-sm text-gray-500 mt-1">
                      {item.size && <span>Size: {item.size}</span>}
                      {item.color && <span>Color: {item.color}</span>}
                      <span>Qty: {item.quantity}</span>
                    </div>
                    <p className="font-semibold text-gray-900 mt-2">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Transaction Details */}
            {selectedOrder.paymentStatus === 'completed' && selectedOrder.transactionId && (
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-2">Transaction Details</h3>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Transaction ID: <span className="font-mono">{selectedOrder.transactionId}</span></p>
                  {selectedOrder.paidAt && (
                    <p className="text-sm text-gray-600 mt-1">Paid on: {formatDateTime(selectedOrder.paidAt)}</p>
                  )}
                </div>
              </div>
            )}

            {/* Shipping Address */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-2">Shipping Address</h3>
              <div className="p-4 bg-gray-50 rounded-lg text-gray-600">
                {(() => {
                  try {
                    const address = JSON.parse(selectedOrder.shippingAddress || '{}');
                    return `${address.street || 'No street address'}, ${address.city || 'Lagos'}, ${address.state || 'Lagos'}, ${address.country || 'Nigeria'}`;
                  } catch {
                    return selectedOrder.shippingAddress || 'No address provided';
                  }
                })()}
              </div>
            </div>

            {/* Order Summary */}
            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span className="text-gray-900">Total Amount</span>
                <span className="text-orange-500">{formatPrice(selectedOrder.totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Order List View
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-orange-500" />
            <h2 className="text-xl font-serif font-bold text-gray-900">My Orders</h2>
            <span className="px-2 py-1 bg-orange-100 text-orange-600 text-sm font-medium rounded-full">
              {orders.length} orders
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin mb-4" />
              <p className="text-gray-500">Loading your orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
              <p className="text-gray-500 mb-6">Start shopping to see your orders here.</p>
              <button 
                onClick={onClose}
                className="px-6 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const StatusIcon = statusConfig[order.status]?.icon || Clock;
                const PaymentIcon = paymentStatusConfig[order.paymentStatus || 'pending']?.icon || Clock;
                return (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-gray-900">#{order.orderNumber}</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig[order.status]?.bg || 'bg-gray-100'} ${statusConfig[order.status]?.color || 'text-gray-600'}`}>
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig[order.status]?.label || order.status}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${paymentStatusConfig[order.paymentStatus || 'pending']?.bg || 'bg-gray-100'} ${paymentStatusConfig[order.paymentStatus || 'pending']?.color || 'text-gray-600'}`}>
                          <PaymentIcon className="w-3 h-3" />
                          {paymentStatusConfig[order.paymentStatus || 'pending']?.label || order.paymentStatus}
                        </span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{formatDate(order.createdAt)}</span>
                      <span className="font-semibold text-orange-500">{formatPrice(order.totalAmount)}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{order.items?.length || 0} item(s)</p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}