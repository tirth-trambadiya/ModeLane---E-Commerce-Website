import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  {
    title: "Women's Collection",
    category: 'Women',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=800',
    description: 'Fluid silks, structured blazers & midi silhouettes',
  },
  {
    title: "Men's Tailoring",
    category: 'Men',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=800',
    description: 'Crisp European linens & relaxed minimalist staples',
  },
  {
    title: 'Signature Outerwear',
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&q=80&w=800',
    description: 'Double-faced cashmere coats & weather-proof capes',
  },
  {
    title: 'Leather & Accessories',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
    description: 'Full-grain Italian totes & acetate eyewear',
  },
];

const CategoryCards = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="text-xs uppercase tracking-widest text-amber-700 font-bold">
            Curated Lines
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-stone-900 mt-1">
            Shop by Department
          </h2>
        </div>
        <Link
          to="/shop"
          className="mt-4 md:mt-0 text-xs font-semibold uppercase tracking-widest text-stone-800 hover:text-black flex items-center gap-1 group"
        >
          View Full Catalog
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.category}
            to={`/shop?category=${encodeURIComponent(cat.category)}`}
            className="group relative h-96 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end p-6"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"></div>

            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                Department
              </span>
              <h3 className="font-editorial text-xl font-bold text-white mt-1 group-hover:text-amber-200 transition-colors">
                {cat.title}
              </h3>
              <p className="text-xs text-stone-300 mt-1 line-clamp-1">
                {cat.description}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryCards;
