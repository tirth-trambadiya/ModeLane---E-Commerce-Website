import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const PromoBanner = () => {
  return (
    <section className="bg-[#f4efe8] py-20 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center text-white">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Limited Summer Internship Preview Special</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl font-light text-white leading-tight">
              Enjoy <span className="text-amber-300 font-normal italic">20% Off</span> Your First Order
            </h2>

            <p className="mt-4 text-stone-300 text-sm leading-relaxed max-w-md font-light">
              Experience the craftsmanship of our Italian leather goods, Japanese denim, and double-knit outerwear. Apply promo code at checkout.
            </p>

            <div className="mt-6 p-4 bg-stone-800/80 rounded-lg border border-stone-700 flex items-center justify-between max-w-sm">
              <div>
                <span className="text-[10px] uppercase text-stone-400 block">Promo Code</span>
                <span className="font-mono text-amber-300 text-lg font-bold tracking-wider">
                  SUMMER20
                </span>
              </div>
              <span className="text-xs text-stone-400 bg-stone-700/50 px-2 py-1 rounded">
                Click to copy
              </span>
            </div>

            <div className="mt-8">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-white text-xs uppercase tracking-widest font-semibold rounded-md shadow-lg transition-colors"
              >
                <span>Shop With Code</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1000"
              alt="ModeLane Summer Collection"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
