import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Clock, AlertCircle } from 'lucide-react';
import Loader from '../components/common/Loader';
import api from '../services/api';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error('Failed to fetch user orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Shipped':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'Processing':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  if (loading) {
    return <Loader text="Retrieving your order ledger..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="pb-6 border-b border-stone-200">
        <h1 className="font-editorial text-3xl sm:text-4xl text-stone-900">
          Order Ledger & History
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          Review previous acquisitions, current tracking milestones, and digital receipts.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="max-w-md mx-auto py-20 text-center">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
            <Package className="w-8 h-8" />
          </div>
          <h2 className="font-editorial text-2xl text-stone-900">No Orders Placed Yet</h2>
          <p className="text-xs text-stone-500 mt-2">
            You have not placed any orders yet. Discover timeless craftsmanship in our collections.
          </p>
          <div className="mt-6">
            <Link
              to="/shop"
              className="inline-flex items-center px-6 py-3 bg-stone-900 text-white rounded-md text-xs font-semibold uppercase tracking-wider hover:bg-stone-800"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden hover:border-stone-400 transition-colors"
            >
              {/* Order Header */}
              <div className="bg-stone-50/80 px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <span className="text-stone-400 uppercase tracking-wider block text-[10px]">
                      Order Placed
                    </span>
                    <span className="font-medium text-stone-800">
                      {new Date(order.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <div>
                    <span className="text-stone-400 uppercase tracking-wider block text-[10px]">
                      Total Price
                    </span>
                    <span className="font-mono font-bold text-stone-900">
                      ${order.totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <div>
                    <span className="text-stone-400 uppercase tracking-wider block text-[10px]">
                      Ship To
                    </span>
                    <span className="font-medium text-stone-800">
                      {order.shippingAddress.fullName}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                  <Link
                    to={`/orders/${order._id}`}
                    className="flex items-center gap-1 font-semibold text-stone-900 hover:text-amber-800 transition-colors"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Order Items preview */}
              <div className="p-6 divide-y divide-stone-100">
                {order.orderItems.map((item, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-16 object-cover rounded bg-stone-100"
                      />
                      <div>
                        <h4 className="font-medium text-stone-900 text-sm">{item.name}</h4>
                        <p className="text-xs text-stone-500 mt-0.5">
                          Qty: {item.qty} &middot; Size: {item.size} &middot; ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono font-semibold text-sm text-stone-900">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
