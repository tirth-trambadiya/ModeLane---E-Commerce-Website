import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, ShoppingBag } from 'lucide-react';
import confetti from 'canvas-confetti';

const OrderSuccessPage = () => {
  const { id } = useParams();

  useEffect(() => {
    // Fire festive celebratory confetti burst
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#aa7456', '#d4af37', '#1c1917', '#e7e5e4'],
      });
    } catch (e) {
      // safe fallback if confetti fails
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
        Order Confirmed
      </span>

      <h1 className="font-editorial text-3xl sm:text-5xl text-stone-900 mt-2 font-normal">
        Thank You for Your Patronage
      </h1>

      <p className="mt-4 text-xs sm:text-sm text-stone-500 max-w-lg mx-auto leading-relaxed">
        Your bespoke order has been successfully placed and dispatched to our fulfillment atelier. A confirmation invoice has been generated for your records.
      </p>

      {/* Order Reference Box */}
      <div className="mt-8 p-6 bg-white rounded-xl border border-stone-200 shadow-sm max-w-md mx-auto text-left space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-stone-500">Order Reference:</span>
          <span className="font-mono font-bold text-stone-900 truncate max-w-[200px]">{id}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-stone-500">Estimated Delivery:</span>
          <span className="font-medium text-stone-900">Within 3-5 Business Days</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-stone-500">Courier Partner:</span>
          <span className="font-medium text-stone-900">BlueDart Express Air</span>
        </div>
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to={`/orders/${id}`}
          className="w-full sm:w-auto px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-md text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-colors"
        >
          <Package className="w-4 h-4" />
          <span>Track Order Status</span>
        </Link>

        <Link
          to="/shop"
          className="w-full sm:w-auto px-8 py-3.5 border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-md text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
