import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartItemRow = ({ item }) => {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-6 border-b border-stone-200 gap-4">
      {/* Product Image & Info */}
      <div className="flex items-center gap-4">
        <Link
          to={`/product/${item.product}`}
          className="w-20 h-24 sm:w-24 sm:h-32 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover object-center"
          />
        </Link>

        <div>
          <Link
            to={`/product/${item.product}`}
            className="font-editorial text-base sm:text-lg font-medium text-stone-900 hover:text-amber-800 transition-colors line-clamp-1"
          >
            {item.name}
          </Link>

          <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
            <span>Size: <strong className="text-stone-700">{item.size}</strong></span>
            <span>&middot;</span>
            <span>Color: <strong className="text-stone-700">{item.color}</strong></span>
          </div>

          <div className="text-sm font-semibold text-stone-900 mt-2">
            ${item.price.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
        <div className="flex items-center border border-stone-300 rounded-md bg-white">
          <button
            onClick={() => updateQty(item.product, item.size, item.color, item.qty - 1)}
            className="p-1.5 text-stone-600 hover:text-black hover:bg-stone-50 rounded-l-md transition-colors"
            title="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center text-xs font-semibold font-mono text-stone-900">
            {item.qty}
          </span>
          <button
            onClick={() => updateQty(item.product, item.size, item.color, item.qty + 1)}
            disabled={item.qty >= item.countInStock}
            className="p-1.5 text-stone-600 hover:text-black hover:bg-stone-50 rounded-r-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="text-right min-w-[80px]">
          <span className="font-semibold text-base text-stone-900 font-mono">
            ${(item.price * item.qty).toFixed(2)}
          </span>
        </div>

        <button
          onClick={() => removeFromCart(item.product, item.size, item.color)}
          className="text-stone-400 hover:text-rose-600 transition-colors p-1.5"
          title="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CartItemRow;
