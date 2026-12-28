import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import CartItemRow from '../components/cart/CartItemRow';
import CartSummary from '../components/cart/CartSummary';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, clearCart, totalCartCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6 text-stone-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-editorial text-3xl font-bold text-stone-900">
          Your Shopping Bag is Empty
        </h1>
        <p className="mt-3 text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
          Looks like you haven't discovered your wardrobe additions yet. Explore our latest tailoring and leather goods.
        </p>
        <div className="mt-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-md text-xs font-semibold uppercase tracking-widest transition-colors"
          >
            <span>Explore Collections</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 border-b border-stone-200 gap-4">
        <div>
          <h1 className="font-editorial text-3xl sm:text-4xl text-stone-900">
            Shopping Bag
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Review your {totalCartCount} selected luxury {totalCartCount === 1 ? 'piece' : 'pieces'}.
          </p>
        </div>

        <button
          onClick={clearCart}
          className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-rose-600 transition-colors font-medium self-start"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Shopping Bag</span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Cart items list */}
        <div className="lg:col-span-8">
          <div className="divide-y divide-stone-200">
            {cartItems.map((item) => (
              <CartItemRow
                key={`${item.product}-${item.size}-${item.color}`}
                item={item}
              />
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-stone-700 hover:text-stone-950 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* Order calculation & checkout summary */}
        <div className="lg:col-span-4 sticky top-28">
          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default CartPage;
