import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, ArrowRight, Check, X, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartSummary = ({ showCheckoutBtn = true }) => {
  const {
    subtotal,
    coupon,
    discountAmount,
    shippingAmount,
    taxAmount,
    total,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [isApplying, setIsApplying] = useState(false);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setIsApplying(true);
    setFeedback(null);
    const result = await applyCoupon(couponCode.trim());
    setIsApplying(false);

    setFeedback({
      type: result.success ? 'success' : 'error',
      text: result.message,
    });

    if (result.success) {
      setCouponCode('');
    }
  };

  const freeShippingThreshold = 150;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="bg-stone-50 rounded-xl p-6 border border-stone-200 shadow-sm">
      <h3 className="font-editorial text-xl font-bold text-stone-900 pb-4 border-b border-stone-200">
        Order Summary
      </h3>

      {/* Free Shipping Progress Indicator */}
      <div className="py-4 border-b border-stone-200">
        {remainingForFreeShipping > 0 ? (
          <p className="text-xs text-stone-600 mb-2">
            Add <strong className="text-stone-900 font-mono">${remainingForFreeShipping.toFixed(2)}</strong> more to unlock <span className="text-amber-700 font-semibold">Free Express Shipping</span>
          </p>
        ) : (
          <p className="text-xs text-emerald-700 font-semibold mb-2 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> You've unlocked Complimentary Express Delivery!
          </p>
        )}
        <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-amber-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${freeShippingProgress}%` }}
          ></div>
        </div>
      </div>

      {/* Promo Code Box */}
      <div className="py-4 border-b border-stone-200">
        {coupon ? (
          <div className="flex items-center justify-between p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-xs">
            <div className="flex items-center gap-2 text-amber-900 font-medium">
              <Tag className="w-3.5 h-3.5" />
              <span>Promo: <strong>{coupon.code}</strong> (-{coupon.percentage}%)</span>
            </div>
            <button
              onClick={removeCoupon}
              className="text-stone-400 hover:text-stone-700 p-1"
              title="Remove promo"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code (e.g. SUMMER20)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900 uppercase font-mono"
              />
              <button
                type="submit"
                disabled={isApplying || !couponCode.trim()}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-50 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                Apply
              </button>
            </div>
            {feedback && (
              <p
                className={`text-xs ${
                  feedback.type === 'success' ? 'text-emerald-600 font-medium' : 'text-rose-600'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </form>
        )}
      </div>

      {/* Calculations */}
      <div className="py-4 space-y-3 text-xs text-stone-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-mono text-stone-900 font-medium">${subtotal.toFixed(2)}</span>
        </div>

        {discountAmount > 0 && (
          <div className="flex justify-between text-amber-700 font-medium">
            <span>Discount ({coupon?.code})</span>
            <span className="font-mono">-${discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="font-mono text-stone-900 font-medium">
            {shippingAmount === 0 ? <span className="text-emerald-700 uppercase font-bold text-[10px]">Free</span> : `$${shippingAmount.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Estimated Sales Tax (8%)</span>
          <span className="font-mono text-stone-900 font-medium">${taxAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* Total */}
      <div className="pt-4 border-t border-stone-200 flex justify-between items-baseline">
        <span className="text-sm font-bold text-stone-900 uppercase tracking-wider">
          Total Amount
        </span>
        <span className="font-editorial text-2xl font-bold text-stone-950 font-mono">
          ${total.toFixed(2)}
        </span>
      </div>

      {showCheckoutBtn && (
        <div className="mt-6">
          <Link
            to="/checkout"
            className="w-full py-3.5 px-6 bg-stone-900 hover:bg-stone-800 active:scale-98 text-white rounded-md text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-stone-500">
            <ShieldCheck className="w-3.5 h-3.5 text-stone-600" />
            <span>Encrypted 256-bit Secure Checkout</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartSummary;
