import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Award, ShieldCheck, Clock } from 'lucide-react';
import HeroBanner from '../components/home/HeroBanner';
import CategoryCards from '../components/home/CategoryCards';
import PromoBanner from '../components/home/PromoBanner';
import ProductCard from '../components/product/ProductCard';
import Loader from '../components/common/Loader';
import api from '../services/api';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products/featured');
        setFeaturedProducts(data);
      } catch (err) {
        console.error('Error loading featured products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-16">
      {/* Hero Header */}
      <HeroBanner />

      {/* Shop by Department Grid */}
      <CategoryCards />

      {/* Featured Signature Collection */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-700 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Signature Essentials</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl text-stone-900 mt-1">
              Curated Masterpieces
            </h2>
          </div>
          <Link
            to="/shop"
            className="mt-4 md:mt-0 text-xs font-semibold uppercase tracking-widest text-stone-800 hover:text-black flex items-center gap-1.5 group"
          >
            Explore Complete Range
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <Loader text="Loading curated signature pieces..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Mid-page Promo Voucher */}
      <PromoBanner />

      {/* Brand Ethos & Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-stone-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-stone-900">Artisanal Craftsmanship</h3>
            <p className="mt-2 text-xs text-stone-500 leading-relaxed">
              Every garment is created in limited runs with European heritage mills using ethically sourced organic cashmere, silk, and virgin wool.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-stone-900">Guaranteed Longevity</h3>
            <p className="mt-2 text-xs text-stone-500 leading-relaxed">
              Reinforced construction and premium hardware ensure your ModeLane staples remain quintessential wardrobe foundations for years to come.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-editorial text-lg font-bold text-stone-900">Bespoke Concierge</h3>
            <p className="mt-2 text-xs text-stone-500 leading-relaxed">
              Enjoy tailored size consultations, white-glove packaging, and doorstep alterations for select collection pieces.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
