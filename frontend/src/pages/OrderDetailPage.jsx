import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  Printer,
  XCircle,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
} from 'lucide-react';
import Loader from '../components/common/Loader';
import api from '../services/api';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchOrder = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/orders/${id}`);
      setOrder(data);
    } catch (err) {
      console.error('Failed to load order:', err);
      setErrorMsg(err.response?.data?.message || 'Order could not be found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleCancelOrder = async () => {
    if (!window.confirm('Are you sure you wish to cancel this order? This will restock the inventory.')) {
      return;
    }

    setCancelling(true);
    try {
      const { data } = await api.put(`/orders/${id}/cancel`);
      setOrder(data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel order');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return <Loader text="Loading order tracking & invoice..." />;
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="font-editorial text-2xl text-stone-900">{errorMsg || 'Order Not Found'}</h2>
        <Link to="/orders" className="mt-4 inline-block text-xs uppercase tracking-wider underline font-semibold">
          Return to My Orders
        </Link>
      </div>
    );
  }

  const steps = ['Placed', 'Processing', 'Shipped', 'Delivered'];
  const currentStepIndex = steps.indexOf(order.status);
  const isCancelled = order.status === 'Cancelled';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Header & Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <Link
            to="/orders"
            className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 uppercase tracking-wider mb-2 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Orders</span>
          </Link>
          <div className="flex items-baseline gap-3">
            <h1 className="font-editorial text-2xl sm:text-3xl text-stone-900 font-normal">
              Order #{order._id.slice(-8).toUpperCase()}
            </h1>
            <span
              className={`px-3 py-0.5 rounded-full text-xs font-semibold ${
                isCancelled
                  ? 'bg-rose-100 text-rose-800'
                  : order.status === 'Delivered'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {order.status}
            </span>
          </div>
          <p className="text-xs text-stone-400 mt-1 font-mono">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 border border-stone-300 rounded-md text-xs font-semibold uppercase tracking-wider text-stone-700 hover:bg-stone-50 flex items-center gap-2 transition-colors print:hidden"
          >
            <Printer className="w-4 h-4" />
            <span>Print Invoice</span>
          </button>

          {!isCancelled && order.status !== 'Shipped' && order.status !== 'Delivered' && (
            <button
              onClick={handleCancelOrder}
              disabled={cancelling}
              className="px-4 py-2 bg-rose-50 border border-rose-200 rounded-md text-xs font-semibold uppercase tracking-wider text-rose-700 hover:bg-rose-100 flex items-center gap-2 transition-colors print:hidden"
            >
              <XCircle className="w-4 h-4" />
              <span>{cancelling ? 'Cancelling...' : 'Cancel Order'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Visual Tracking Progress Tracker (Hidden during print) */}
      {!isCancelled ? (
        <div className="mt-8 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm print:hidden">
          <h3 className="font-editorial text-lg font-bold text-stone-900 mb-6">
            Fulfillment Journey
          </h3>

          <div className="relative flex justify-between items-center max-w-2xl mx-auto">
            {/* Connecting Bar */}
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-stone-200 -z-0"></div>
            <div
              className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-amber-600 transition-all duration-700 -z-0"
              style={{
                width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%`,
              }}
            ></div>

            {steps.map((step, idx) => {
              const isCompleted = currentStepIndex >= idx;
              const isCurrent = currentStepIndex === idx;

              return (
                <div key={step} className="flex flex-col items-center z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      isCompleted
                        ? 'bg-amber-600 border-amber-600 text-white shadow-md'
                        : 'bg-white border-stone-300 text-stone-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <span className="text-xs font-bold font-mono">{idx + 1}</span>
                    )}
                  </div>
                  <span
                    className={`mt-2 text-xs font-semibold tracking-wider uppercase ${
                      isCurrent ? 'text-amber-800 font-bold' : isCompleted ? 'text-stone-900' : 'text-stone-400'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Timeline Milestones Log */}
          {order.statusTimeline && order.statusTimeline.length > 0 && (
            <div className="mt-8 pt-6 border-t border-stone-100 space-y-2 text-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
                Milestone Activity Log
              </span>
              {order.statusTimeline.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-stone-600">
                  <span className="font-mono text-stone-400 text-[11px] min-w-[140px]">
                    {new Date(item.timestamp).toLocaleString()}
                  </span>
                  <span className="font-semibold text-stone-800 min-w-[90px]">{item.status}:</span>
                  <span>{item.note}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-8 p-6 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800">
          <p className="font-bold text-sm">Order Has Been Cancelled</p>
          <p className="mt-1">Inventory stock has been restored to the ModeLane catalog.</p>
        </div>
      )}

      {/* Invoice & Order Summary */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Purchased Items List */}
        <div className="md:col-span-2 bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
          <h3 className="font-editorial text-lg font-bold text-stone-900 pb-4 border-b border-stone-200">
            Acquired Garments & Essentials
          </h3>

          <div className="divide-y divide-stone-100">
            {order.orderItems.map((item, idx) => (
              <div key={idx} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded bg-stone-100"
                  />
                  <div>
                    <h4 className="font-medium text-stone-900 text-sm">{item.name}</h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Size: {item.size} &middot; Color: {item.color}
                    </p>
                    <p className="text-xs text-stone-600 font-mono mt-1">
                      ${item.price.toFixed(2)} &times; {item.qty}
                    </p>
                  </div>
                </div>

                <span className="font-mono font-bold text-base text-stone-900">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Breakdown */}
          <div className="mt-6 pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-mono text-stone-900">${order.itemsPrice.toFixed(2)}</span>
            </div>
            {order.discountPrice > 0 && (
              <div className="flex justify-between text-amber-700 font-semibold">
                <span>Promotional Savings</span>
                <span className="font-mono">-${order.discountPrice.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping & Handling</span>
              <span className="font-mono text-stone-900">
                {order.shippingPrice === 0 ? 'FREE' : `$${order.shippingPrice.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Sales Tax</span>
              <span className="font-mono text-stone-900">${order.taxPrice.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
              <span className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                Total Invoiced
              </span>
              <span className="font-editorial text-2xl font-bold text-stone-950 font-mono">
                ${order.totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Shipping & Payment Meta */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm text-xs">
            <h4 className="font-editorial text-base font-bold text-stone-900 pb-3 border-b border-stone-100 flex items-center gap-2">
              <Truck className="w-4 h-4 text-stone-700" /> Shipping Destination
            </h4>
            <div className="mt-3 space-y-1 text-stone-600 leading-relaxed">
              <p className="font-semibold text-stone-900">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.postalCode}
              </p>
              <p>{order.shippingAddress.country}</p>
              <p className="pt-2 text-stone-500">Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm text-xs">
            <h4 className="font-editorial text-base font-bold text-stone-900 pb-3 border-b border-stone-100 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-stone-700" /> Payment & Settlement
            </h4>
            <div className="mt-3 space-y-2 text-stone-600">
              <div className="flex justify-between">
                <span>Method:</span>
                <span className="font-semibold text-stone-900">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span
                  className={`font-semibold ${
                    order.isPaid ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {order.isPaid ? 'Settled & Paid' : 'Payment Pending'}
                </span>
              </div>
              {order.paymentResult?.id && (
                <div className="pt-2 border-t border-stone-100 text-[10px] text-stone-400 font-mono break-all">
                  Ref: {order.paymentResult.id}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
