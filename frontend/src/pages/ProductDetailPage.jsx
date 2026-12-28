import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Check,
  Shield,
  Truck,
  RefreshCw,
  Plus,
  Minus,
  Star,
  ChevronRight,
  MessageSquare,
} from 'lucide-react';
import Rating from '../components/common/Rating';
import ProductCard from '../components/product/ProductCard';
import Loader from '../components/common/Loader';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Review modal state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
      setRelatedProducts(data.relatedProducts || []);
      setSelectedImage(data.product.images?.[0] || '');
      setSelectedSize(data.product.sizes?.[0] || 'M');
      setSelectedColor(data.product.colors?.[0] || 'Standard');
      setQuantity(1);
    } catch (err) {
      console.error('Error fetching product details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return <Loader text="Unveiling product details..." />;
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-editorial text-2xl text-stone-900">Piece Not Found</h2>
        <Link to="/shop" className="mt-4 inline-block text-xs uppercase tracking-widest font-semibold underline">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const effectivePrice = product.discountPrice || product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  const handleAddToCart = () => {
    if (product.countInStock > 0) {
      addToCart(product, quantity, selectedSize, selectedColor);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    setSubmittingReview(true);
    setReviewError('');
    try {
      await api.post(`/products/${product._id}/reviews`, {
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviewModalOpen(false);
      setReviewComment('');
      fetchProduct(); // Refresh reviews
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to post review');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-stone-500 mb-8 uppercase tracking-wider">
        <Link to="/" className="hover:text-black">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/shop" className="hover:text-black">Shop</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-black">{product.category}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-stone-900 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Showcase: Gallery & Purchasing Console */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Image Gallery */}
        <div className="flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto max-h-[600px] flex-shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-20 sm:w-20 sm:h-24 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === img ? 'border-stone-900' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} preview ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Main Visual */}
          <div className="relative flex-1 aspect-[3/4] bg-stone-100 rounded-xl overflow-hidden shadow-sm">
            <img
              src={selectedImage || product.images?.[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
            {hasDiscount && (
              <span className="absolute top-4 left-4 bg-amber-700 text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-md">
                Sale
              </span>
            )}
          </div>
        </div>

        {/* Right: Product Details & Purchase Form */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-amber-700 font-bold">
                {product.brand} &middot; {product.category}
              </span>
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-2.5 rounded-full border transition-all ${
                  inWishlist
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
                title={inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-rose-600' : ''}`} />
              </button>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl text-stone-900 mt-2 font-normal">
              {product.name}
            </h1>

            {/* Rating & Reviews anchor */}
            <div className="mt-3 flex items-center gap-3">
              <Rating value={product.rating} numReviews={product.numReviews} size="w-4 h-4" />
              <span className="text-xs text-stone-400">&middot;</span>
              <a href="#reviews" className="text-xs text-stone-600 hover:underline">
                Read customer reviews
              </a>
            </div>

            {/* Price block */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-editorial text-3xl font-bold text-stone-900 font-mono">
                ${effectivePrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-base text-stone-400 line-through font-mono">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 text-sm text-stone-600 leading-relaxed font-light">
              {product.description}
            </p>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-stone-900 block mb-2.5">
                  Select Color: <span className="font-normal text-stone-600">{selectedColor}</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-1.5 text-xs rounded-md border transition-all ${
                        selectedColor === color
                          ? 'border-stone-900 bg-stone-900 text-white font-medium'
                          : 'border-stone-300 text-stone-700 hover:border-stone-500'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-900">
                    Select Size: <span className="font-normal text-stone-600">{selectedSize}</span>
                  </span>
                  <span className="text-[11px] text-stone-500 underline cursor-pointer">
                    Size Guide
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] py-2 px-3 text-xs font-mono font-medium rounded-md border transition-all ${
                        selectedSize === size
                          ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                          : 'border-stone-300 text-stone-700 hover:border-stone-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock indicator & Quantity */}
            <div className="mt-8 flex items-center gap-6">
              <div className="flex items-center border border-stone-300 rounded-md bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-stone-600 hover:text-black"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-xs font-mono font-semibold">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.countInStock, q + 1))}
                  disabled={quantity >= product.countInStock}
                  className="p-2 text-stone-600 hover:text-black disabled:opacity-30"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div>
                {product.countInStock > 5 ? (
                  <span className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    In Stock & Ready for Immediate Dispatch
                  </span>
                ) : product.countInStock > 0 ? (
                  <span className="text-xs text-amber-700 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse"></span>
                    Limited Stock: Only {product.countInStock} pieces remaining
                  </span>
                ) : (
                  <span className="text-xs text-rose-700 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-600"></span>
                    Currently Sold Out
                  </span>
                )}
              </div>
            </div>

            {/* Add to Cart CTA */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.countInStock === 0 || added}
                className={`flex-1 py-4 px-8 rounded-md text-xs font-semibold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl ${
                  product.countInStock === 0
                    ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                    : added
                    ? 'bg-emerald-700 text-white'
                    : 'bg-stone-900 hover:bg-stone-800 text-white active:scale-98'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Shopping Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add to Shopping Bag
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Guarantees */}
          <div className="mt-10 pt-6 border-t border-stone-200 grid grid-cols-3 gap-4 text-center text-xs text-stone-600">
            <div className="flex flex-col items-center">
              <Truck className="w-4 h-4 text-stone-700 mb-1" />
              <span>Complimentary Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <RefreshCw className="w-4 h-4 text-stone-700 mb-1" />
              <span>30-Day Doorstep Returns</span>
            </div>
            <div className="flex flex-col items-center">
              <Shield className="w-4 h-4 text-stone-700 mb-1" />
              <span>Authenticity Certified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section id="reviews" className="mt-20 pt-12 border-t border-stone-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-stone-900">
              Customer Feedback ({product.reviews?.length || 0})
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Verified testimonials from ModeLane clientele.
            </p>
          </div>

          <button
            onClick={() => {
              if (!user) {
                alert('Please sign in to write a product review.');
                return;
              }
              setReviewModalOpen(true);
            }}
            className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors flex items-center gap-2 self-start"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {product.reviews?.length === 0 ? (
          <div className="p-8 bg-stone-50 rounded-xl text-center text-stone-500 text-xs">
            No reviews submitted yet for this item. Be the first to share your impression!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((rev) => (
              <div key={rev._id || rev.createdAt} className="p-6 bg-white rounded-xl border border-stone-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-stone-900 text-sm">{rev.name}</span>
                  <span className="text-[11px] text-stone-400">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <Rating value={rev.rating} showCount={false} size="w-3.5 h-3.5" />
                <p className="mt-3 text-xs text-stone-600 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Write Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-stone-100">
            <h3 className="font-editorial text-xl font-bold text-stone-900">
              Review {product.name}
            </h3>
            <p className="text-xs text-stone-500 mt-1">Share your thoughts on tailoring, fit, and texture.</p>

            <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
              {reviewError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-md">
                  {reviewError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                  Overall Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setReviewRating(s)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          reviewRating >= s ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-1">
                  Your Impressions
                </label>
                <textarea
                  rows="4"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="The drape is magnificent, pairs well with..."
                  required
                  className="w-full p-3 text-xs border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
                >
                  {submittingReview ? 'Submitting...' : 'Post Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-12 border-t border-stone-200">
          <h2 className="font-editorial text-2xl font-bold text-stone-900 mb-8">
            Complements in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel._id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;
