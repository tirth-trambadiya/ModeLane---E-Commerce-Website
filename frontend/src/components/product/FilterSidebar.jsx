import React from 'react';
import { Filter, X, RotateCcw } from 'lucide-react';

const FilterSidebar = ({
  categories = [],
  selectedCategory,
  onSelectCategory,
  priceRange,
  onPriceChange,
  inStockOnly,
  onToggleInStock,
  minRating,
  onSelectRating,
  onResetFilters,
  isOpen,
  onClose,
}) => {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-2xl transition-transform duration-300 md:static md:z-0 md:w-64 md:p-0 md:shadow-none md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between pb-4 border-b border-stone-200 md:hidden">
        <h3 className="font-editorial text-lg font-bold text-stone-900">Filters</h3>
        <button onClick={onClose} className="p-1 text-stone-500 hover:text-black">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center justify-between py-4">
        <span className="text-xs uppercase tracking-widest font-bold text-stone-900 flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-stone-600" /> Filter By
        </span>
        <button
          onClick={onResetFilters}
          className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1 font-medium transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Categories */}
      <div className="py-4 border-t border-stone-100">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700 mb-3">
          Department
        </h4>
        <div className="space-y-1.5">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`w-full text-left text-sm py-1.5 px-2.5 rounded-md transition-all ${
                (selectedCategory === cat || (cat === 'All' && !selectedCategory))
                  ? 'bg-stone-900 text-white font-medium shadow-sm'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {cat === 'All' ? 'All Collections' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="py-4 border-t border-stone-100">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
            Max Price
          </h4>
          <span className="text-xs font-bold text-stone-900 font-mono">
            ${priceRange}
          </span>
        </div>
        <input
          type="range"
          min="20"
          max="350"
          step="10"
          value={priceRange}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full accent-stone-900 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-stone-400 font-mono mt-1">
          <span>$20</span>
          <span>$350+</span>
        </div>
      </div>

      {/* Customer Rating Filter */}
      <div className="py-4 border-t border-stone-100">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2.5">
          Rating
        </h4>
        <div className="space-y-1.5">
          {[4, 3, 2].map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 text-xs text-stone-600 hover:text-stone-900 cursor-pointer"
            >
              <input
                type="radio"
                name="ratingFilter"
                checked={minRating === r}
                onChange={() => onSelectRating(r)}
                className="accent-stone-900"
              />
              <span>{r} Stars & above</span>
            </label>
          ))}
          <label className="flex items-center gap-2 text-xs text-stone-600 hover:text-stone-900 cursor-pointer">
            <input
              type="radio"
              name="ratingFilter"
              checked={minRating === 0}
              onChange={() => onSelectRating(0)}
              className="accent-stone-900"
            />
            <span>All Ratings</span>
          </label>
        </div>
      </div>

      {/* In Stock Only */}
      <div className="py-4 border-t border-stone-100">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs font-medium text-stone-700">In-Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onToggleInStock(e.target.checked)}
            className="w-4 h-4 rounded text-stone-900 accent-stone-900 focus:ring-stone-900 cursor-pointer"
          />
        </label>
      </div>
    </aside>
  );
};

export default FilterSidebar;
