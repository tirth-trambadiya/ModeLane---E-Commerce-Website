import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import FilterSidebar from '../components/product/FilterSidebar';
import Loader from '../components/common/Loader';
import api from '../services/api';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State from URL or defaults
  const categoryParam = searchParams.get('category') || 'All';
  const keywordParam = searchParams.get('keyword') || '';
  const sortParam = searchParams.get('sortBy') || 'newest';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [priceRange, setPriceRange] = useState(350);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState(sortParam);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category param change
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory && selectedCategory !== 'All') {
        params.append('category', selectedCategory);
      }
      if (keywordParam) {
        params.append('keyword', keywordParam);
      }
      if (priceRange < 350) {
        params.append('maxPrice', priceRange);
      }
      if (minRating > 0) {
        params.append('rating', minRating);
      }
      if (inStockOnly) {
        params.append('inStock', 'true');
      }
      params.append('sortBy', sortBy);
      params.append('page', page);
      params.append('limit', 12);

      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data.products);
      setPages(data.pages);
      setTotalProducts(data.totalProducts);
      if (data.categories) {
        setCategories(data.categories);
      }
    } catch (err) {
      console.error('Error fetching shop catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, keywordParam, priceRange, minRating, inStockOnly, sortBy, page]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setPage(1);
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
    setMobileFilterOpen(false);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setPriceRange(350);
    setInStockOnly(false);
    setMinRating(0);
    setSortBy('newest');
    setPage(1);
    setSearchParams({});
  };

  const handleClearSearch = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('keyword');
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header breadcrumb & title */}
      <div className="pb-8 border-b border-stone-200">
        <span className="text-[11px] uppercase tracking-widest text-stone-500 block mb-1">
          Catalog &middot; {selectedCategory === 'All' ? 'All Pieces' : selectedCategory}
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-editorial text-3xl sm:text-5xl text-stone-900 font-normal">
              {selectedCategory === 'All' ? 'All Collections' : `${selectedCategory} Collection`}
            </h1>
            {keywordParam && (
              <div className="mt-2 flex items-center gap-2 text-xs text-stone-600">
                <span>Search results for "{keywordParam}"</span>
                <button
                  onClick={handleClearSearch}
                  className="p-0.5 rounded-full hover:bg-stone-200 text-stone-500"
                  title="Clear keyword"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Sort & Mobile filter button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 px-3 py-2 border border-stone-300 rounded-md text-xs font-semibold uppercase tracking-wider"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setPage(1);
                }}
                className="bg-white border border-stone-300 rounded-md py-1.5 px-3 text-xs font-medium text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-900"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="mt-8 flex gap-10 items-start">
        {/* Filter Sidebar */}
        <FilterSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
          priceRange={priceRange}
          onPriceChange={(val) => {
            setPriceRange(val);
            setPage(1);
          }}
          inStockOnly={inStockOnly}
          onToggleInStock={(val) => {
            setInStockOnly(val);
            setPage(1);
          }}
          minRating={minRating}
          onSelectRating={(val) => {
            setMinRating(val);
            setPage(1);
          }}
          onResetFilters={handleResetFilters}
          isOpen={mobileFilterOpen}
          onClose={() => setMobileFilterOpen(false)}
        />

        {/* Catalog grid */}
        <div className="flex-1 min-w-0">
          <div className="mb-4 flex items-center justify-between text-xs text-stone-500">
            <span>
              Showing <strong className="text-stone-900">{products.length}</strong> of{' '}
              <strong className="text-stone-900">{totalProducts}</strong> luxury essentials
            </span>
          </div>

          {loading ? (
            <Loader text="Filtering catalog..." />
          ) : products.length === 0 ? (
            <div className="bg-white rounded-xl border border-stone-200 p-12 text-center my-8">
              <h3 className="font-editorial text-xl text-stone-800">No items match your criteria</h3>
              <p className="text-xs text-stone-500 mt-2">
                Try adjusting your price range, clearing your search, or selecting a different category.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 px-6 py-2.5 bg-stone-900 text-white rounded-md text-xs uppercase tracking-widest font-semibold hover:bg-stone-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2 border-t border-stone-200 pt-8">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className="p-2 border border-stone-300 rounded-md disabled:opacity-30 hover:bg-stone-100 transition-colors"
                title="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {[...Array(pages).keys()].map((x) => (
                <button
                  key={x + 1}
                  onClick={() => setPage(x + 1)}
                  className={`w-9 h-9 text-xs font-semibold font-mono rounded-md transition-all ${
                    page === x + 1
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'border border-stone-300 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {x + 1}
                </button>
              ))}

              <button
                onClick={() => setPage((prev) => Math.min(prev + 1, pages))}
                disabled={page === pages}
                className="p-2 border border-stone-300 rounded-md disabled:opacity-30 hover:bg-stone-100 transition-colors"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
