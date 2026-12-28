import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Truck, RefreshCw, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      {/* Brand value propositions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-stone-800 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="p-3 bg-stone-800 rounded-full text-amber-400">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm">Complimentary Delivery</h4>
            <p className="text-xs text-stone-400 mt-0.5">Free global shipping on orders exceeding $150.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="p-3 bg-stone-800 rounded-full text-amber-400">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm">30-Day Effortless Returns</h4>
            <p className="text-xs text-stone-400 mt-0.5">Complimentary door-step exchange and returns.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="p-3 bg-stone-800 rounded-full text-amber-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm">Encrypted Payments</h4>
            <p className="text-xs text-stone-400 mt-0.5">End-to-end 256-bit security & verified checkout.</p>
          </div>
        </div>
      </div>

      {/* Main footer directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <span className="font-editorial text-2xl font-bold tracking-widest text-white uppercase">
            ModeLane
          </span>
          <p className="mt-4 text-xs text-stone-400 leading-relaxed">
            Curating contemporary wardrobe essentials with timeless tailoring, premium natural textiles, and architectural silhouettes.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs text-stone-500">
            <span>Summer Internship Project</span> &middot; <span>MERN Stack</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
            Collections
          </h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li><Link to="/shop?category=Men" className="hover:text-white transition-colors">Men's Apparel</Link></li>
            <li><Link to="/shop?category=Women" className="hover:text-white transition-colors">Women's Atelier</Link></li>
            <li><Link to="/shop?category=Outerwear" className="hover:text-white transition-colors">Tailored Outerwear</Link></li>
            <li><Link to="/shop?category=Accessories" className="hover:text-white transition-colors">Leather & Accessories</Link></li>
            <li><Link to="/shop?category=Footwear" className="hover:text-white transition-colors">Artisanal Footwear</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
            Client Concierge
          </h4>
          <ul className="space-y-2.5 text-xs text-stone-400">
            <li><Link to="/orders" className="hover:text-white transition-colors">Order Tracking</Link></li>
            <li><Link to="/profile" className="hover:text-white transition-colors">Account Management</Link></li>
            <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Bag</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition-colors">Saved Wishlist</Link></li>
            <li><Link to="/admin" className="hover:text-amber-400 font-medium transition-colors">Admin Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
            The ModeLane Journal
          </h4>
          <p className="text-xs text-stone-400 mb-3 leading-relaxed">
            Subscribe for seasonal private previews, styling lookbooks, and exclusive member discounts.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-stone-800 text-xs px-3 py-2 text-white border border-stone-700 rounded-l-md focus:outline-none focus:border-amber-400"
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing to the ModeLane Journal!');
              }}
              className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 text-xs font-semibold rounded-r-md transition-colors"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
        <p>&copy; {new Date().getFullYear()} ModeLane Inc. All rights reserved. Designed for Summer Internship Evaluation.</p>
        <div className="flex items-center space-x-6 text-[11px]">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Security Protocol</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
