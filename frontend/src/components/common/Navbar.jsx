import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Menu,
  X,
  ShieldCheck,
  Package,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { totalCartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?keyword=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 transition-all">
      {/* Announcement bar */}
      <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 text-center font-medium tracking-wide">
        Complimentary express delivery on orders over $150 &middot; Use code <span className="text-amber-400 font-semibold tracking-wider">SUMMER20</span> for 20% off
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Mobile hamburger & Nav Links */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-stone-700 hover:text-black focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wider uppercase text-stone-700">
              <Link to="/shop" className="hover:text-black transition-colors hover:underline underline-offset-8">
                All Collections
              </Link>
              <Link to="/shop?category=Men" className="hover:text-black transition-colors hover:underline underline-offset-8">
                Men
              </Link>
              <Link to="/shop?category=Women" className="hover:text-black transition-colors hover:underline underline-offset-8">
                Women
              </Link>
              <Link to="/shop?category=Outerwear" className="hover:text-black transition-colors hover:underline underline-offset-8">
                Outerwear
              </Link>
              <Link to="/shop?category=Accessories" className="hover:text-black transition-colors hover:underline underline-offset-8">
                Accessories
              </Link>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex-shrink-0 text-center">
            <Link to="/" className="inline-block group">
              <span className="font-editorial text-2xl sm:text-3xl font-bold tracking-widest text-stone-900 uppercase group-hover:opacity-85 transition-opacity">
                ModeLane
              </span>
              <span className="block text-[9px] uppercase tracking-[0.3em] text-stone-600 font-sans">
                Atelier &middot; Est. 2026
              </span>
            </Link>
          </div>

          {/* Right: Search, Wishlist, User, Cart */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            {/* Desktop Search Toggle / Bar */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input
                    type="text"
                    placeholder="Search coats, linen, leather..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-48 sm:w-64 pl-3 pr-8 py-1.5 text-xs bg-stone-100 border border-stone-300 rounded-full focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="absolute right-2 text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-stone-700 hover:text-stone-950 transition-colors"
                  title="Search catalog"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-2 text-stone-700 hover:text-stone-950 transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-stone-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* User Account Dropdown */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-1.5 p-1 rounded-full hover:bg-stone-100 transition-colors text-stone-700 focus:outline-none"
                  >
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-stone-300"
                    />
                    <ChevronDown className="w-3.5 h-3.5 text-stone-500 hidden sm:block" />
                  </button>

                  {dropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-stone-100 py-2 z-50 text-sm animate-in fade-in zoom-in-95 duration-150"
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-stone-100">
                        <p className="font-semibold text-stone-900 truncate">{user.name}</p>
                        <p className="text-xs text-stone-600 truncate">{user.email}</p>
                        {isAdmin && (
                          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold tracking-wide bg-amber-100 text-amber-900 rounded-full">
                            Administrator
                          </span>
                        )}
                      </div>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-stone-700 hover:bg-stone-50 hover:text-stone-900 font-medium"
                        >
                          <ShieldCheck className="w-4 h-4 text-amber-700" />
                          Admin Console
                        </Link>
                      )}

                      <Link
                        to="/orders"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-stone-700 hover:bg-stone-50 hover:text-stone-900"
                      >
                        <Package className="w-4 h-4 text-stone-600" />
                        My Orders
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-stone-700 hover:bg-stone-50 hover:text-stone-900"
                      >
                        <User className="w-4 h-4 text-stone-600" />
                        Account Settings
                      </Link>

                      <div className="border-t border-stone-100 my-1"></div>

                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-red-600 hover:bg-red-50 text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="p-2 text-stone-700 hover:text-stone-950 transition-colors flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              )}
            </div>

            {/* Cart Icon & Counter */}
            <Link
              to="/cart"
              className="relative p-2 text-stone-900 hover:opacity-80 transition-opacity"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-6 h-6" />
              {totalCartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-amber-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                  {totalCartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Navigation Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <form onSubmit={handleSearch} className="relative pb-2">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-stone-100 rounded-lg border border-stone-200 focus:outline-none"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
          </form>

          <div className="flex flex-col space-y-2 text-sm font-medium tracking-wide uppercase text-stone-800">
            <Link
              to="/shop"
              onClick={() => setMobileOpen(false)}
              className="py-2 px-3 rounded hover:bg-stone-50"
            >
              All Collections
            </Link>
            <Link
              to="/shop?category=Men"
              onClick={() => setMobileOpen(false)}
              className="py-2 px-3 rounded hover:bg-stone-50"
            >
              Men
            </Link>
            <Link
              to="/shop?category=Women"
              onClick={() => setMobileOpen(false)}
              className="py-2 px-3 rounded hover:bg-stone-50"
            >
              Women
            </Link>
            <Link
              to="/shop?category=Outerwear"
              onClick={() => setMobileOpen(false)}
              className="py-2 px-3 rounded hover:bg-stone-50"
            >
              Outerwear
            </Link>
            <Link
              to="/shop?category=Accessories"
              onClick={() => setMobileOpen(false)}
              className="py-2 px-3 rounded hover:bg-stone-50"
            >
              Accessories
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded bg-amber-50 text-amber-900 font-semibold"
              >
                Admin Console
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
