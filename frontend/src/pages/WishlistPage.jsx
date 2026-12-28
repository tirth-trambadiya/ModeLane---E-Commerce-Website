import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product, 1, product.sizes?.[0] || 'M', product.colors?.[0] || 'Standard');
    toggleWishlist(product);
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
          <Heart className="w-8 h-8" />
        </div>
        <h1 className="font-editorial text-3xl font-bold text-stone-900">
          Your Wishlist is Empty
        </h1>
        <p className="mt-3 text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
          Save your favorite couture pieces and bespoke garments here to review or purchase later.
        </p>
        <div className="mt-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-md text-xs font-semibold uppercase tracking-widest transition-colors"
          >
            <span>Explore Collections</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="pb-6 border-b border-stone-200">
        <h1 className="font-editorial text-3xl sm:text-4xl text-stone-900">
          Saved Wishlist
        </h1>
        <p className="text-xs text-stone-500 mt-1">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for inspiration.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-lg border border-stone-200 overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div className="relative aspect-[3/4] bg-stone-100">
              <img
                src={product.images?.[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-rose-600 hover:bg-white transition-colors"
                title="Remove from wishlist"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-stone-400 font-bold block mb-1">
                  {product.category}
                </span>
                <Link
                  to={`/product/${product._id}`}
                  className="font-editorial text-base text-stone-900 hover:text-amber-800 line-clamp-1"
                >
                  {product.name}
                </Link>
                <div className="mt-2 text-sm font-semibold text-stone-900 font-mono">
                  ${(product.discountPrice || product.price).toFixed(2)}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex gap-2">
                <button
                  onClick={() => handleMoveToCart(product)}
                  disabled={product.countInStock === 0}
                  className="flex-1 py-2 px-3 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-200 disabled:text-stone-400 text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Move to Bag</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
