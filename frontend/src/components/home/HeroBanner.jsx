import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const HeroBanner = () => {
  return (
    <div className="relative bg-stone-900 text-white overflow-hidden">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000"
          alt="ModeLane High Fashion Campaign"
          className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs tracking-widest uppercase mb-6 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autumn & Summer Haute Couture 2026</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.1]">
            Architectural <br />
            <span className="font-normal italic text-amber-200">Simplicity</span> & Form.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-lg">
            Impeccably tailored silhouettes, double-faced cashmere, and artisanal leathercraft. Designed for effortless modern presence.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-stone-900 rounded-md font-semibold text-xs uppercase tracking-widest hover:bg-amber-100 hover:text-stone-950 transition-all shadow-xl active:scale-98"
            >
              <span>Explore The Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/shop?category=Outerwear"
              className="inline-flex items-center px-7 py-4 border border-stone-400 text-white rounded-md font-semibold text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
            >
              Signature Outerwear
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
