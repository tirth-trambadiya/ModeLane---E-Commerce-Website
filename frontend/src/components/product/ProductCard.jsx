import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import Rating from '../common/Rating';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const inWishlist = isInWishlist(product._id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.countInStock > 0) {
      addToCart(product, 1, product.sizes?.[0] || 'M', product.colors?.[0] || 'Standard');
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      className="group relative flex flex-col bg-white rounded-lg overflow-hidden border border-stone-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <Link
        to={`/product/${product._id}`}
        className="relative aspect-[3/4] overflow-hidden bg-stone-100 block"
      >
        <img
          src={
            isHovered && product.images?.[1]
              ? product.images[1]
              : product.images?.[0] || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800'
          }
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="bg-amber-700 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              -{discountPercentage}%
            </span>
          )}
          {product.countInStock === 0 && (
            <span className="bg-stone-800 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              Sold Out
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-stone-900 text-amber-300 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              Signature
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${
            inWishlist
              ? 'bg-rose-50 text-rose-600 shadow-sm'
              : 'bg-white/80 text-stone-700 hover:bg-white hover:text-stone-950'
          }`}
          title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-rose-600' : ''}`} />
        </button>

        {/* Quick Add overlay button */}
        {product.countInStock > 0 && (
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
            <button
              onClick={handleQuickAdd}
              disabled={added}
              className={`w-full py-2.5 px-4 text-xs font-semibold tracking-wider uppercase rounded-md shadow-lg transition-all flex items-center justify-center gap-2 ${
                added
                  ? 'bg-emerald-700 text-white'
                  : 'bg-stone-900 text-white hover:bg-stone-800 active:scale-98'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" /> Quick Add
                </>
              )}
            </button>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] text-stone-600 tracking-wider uppercase mb-1">
            <span>{product.brand}</span>
            <span>{product.category}</span>
          </div>

          <Link
            to={`/product/${product._id}`}
            className="block font-medium text-stone-900 hover:text-amber-800 transition-colors line-clamp-1 text-sm sm:text-base font-editorial"
          >
            {product.name}
          </Link>

          <div className="mt-1.5">
            <Rating value={product.rating} numReviews={product.numReviews} size="w-3 h-3" />
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-stone-100 flex items-baseline gap-2">
          {hasDiscount ? (
            <>
              <span className="font-semibold text-stone-900 text-base">
                ${product.discountPrice.toFixed(2)}
              </span>
              <span className="text-xs text-stone-400 line-through">
                ${product.price.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="font-semibold text-stone-900 text-base">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
