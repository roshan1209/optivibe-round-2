import { useState, useMemo } from 'react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../data';
import { ProductCard } from './ProductCard';
import { Leaf, Search } from 'lucide-react';

interface ShopProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  productsData: Product[];
}

export function Shop({ searchQuery, setSearchQuery, onViewDetails, onAddToCart, productsData }: ShopProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [minRating, setMinRating] = useState<number>(0);

  const categories = ['All', ...Array.from(new Set(productsData.map(p => p.category)))];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...productsData];

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => 
          p.name.toLowerCase().includes(q) || 
          p.description.toLowerCase().includes(q) || 
          p.category.toLowerCase().includes(q) ||
          p.materials.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (categoryFilter !== 'All') {
      result = result.filter(p => p.category === categoryFilter);
    }

    // Price filter
    result = result.filter(p => p.price <= maxPrice);

    // Rating filter
    if (minRating > 0) {
      result = result.filter(p => Math.round(p.rating) >= minRating);
    }

    // Sorting
    switch (sortBy) {
      case 'price_low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating_high':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name_az':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // 'featured' - assuming initial array order is featured
        break;
    }

    return result;
  }, [productsData, searchQuery, categoryFilter, maxPrice, minRating, sortBy]);

  const clearFilters = () => {
    setCategoryFilter('All');
    setSortBy('featured');
    setMaxPrice(2000);
    setMinRating(0);
  };

  return (
    <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20">
      
      <div className="flex flex-col gap-8">
        {/* Top Filters */}
        <div className="bg-white dark:bg-neutral-900 p-6 lg:p-8 rounded-[30px] card-shadow border border-emerald-50 dark:border-neutral-800 w-full">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
            <h2 className="text-2xl font-bold text-emerald-950 dark:text-white">Shop sustainably</h2>
            
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, category, material..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-emerald-50/50 dark:bg-neutral-800 border border-emerald-100 dark:border-neutral-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all dark:text-white"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 items-end">
            {/* Category Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-wider mb-2">
                Category
              </label>
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full p-3 rounded-xl bg-emerald-50/50 dark:bg-neutral-800 border border-emerald-100 dark:border-neutral-700 text-emerald-900 dark:text-white focus:ring-2 focus:ring-emerald-500 appearance-none font-medium text-sm  cursor-pointer"
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-[11px] font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-wider mb-2">
                Sort By
              </label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-3 rounded-xl bg-emerald-50/50 dark:bg-neutral-800 border border-emerald-100 dark:border-neutral-700 text-emerald-900 dark:text-white focus:ring-2 focus:ring-emerald-500 appearance-none font-medium text-sm  cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating_high">Rating: High to Low</option>
                <option value="name_az">Name: A-Z</option>
              </select>
            </div>

            {/* Max Price */}
            <div>
              <label className="block text-[11px] font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-wider mb-2 flex justify-between">
                <span>Max Price</span>
                <span className="text-emerald-600">₹{maxPrice}</span>
              </label>
              <input 
                type="range" 
                min="100" 
                max="2000" 
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-10 accent-emerald-600  cursor-pointer"
              />
            </div>

            {/* Rating Filter */}
            <div className="lg:col-span-2 xl:col-span-1">
              <label className="block text-[11px] font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-wider mb-2">
                Min Rating
              </label>
              <div className="flex flex-wrap gap-2">
                {[5, 4, 3, 2, 1].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold transition-colors  ${
                      minRating === rating 
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20' 
                        : 'bg-emerald-50 dark:bg-neutral-800 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-neutral-700'
                    }`}
                  >
                    {rating}{rating < 5 ? '+' : ''} <Leaf className="w-3.5 h-3.5 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <div className="xl:col-span-1 flex items-end">
              <button 
                onClick={() => {
                  clearFilters();
                  setSearchQuery('');
                }}
                className="w-full py-3 px-4 bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 text-gray-600 dark:text-gray-300 rounded-xl font-bold transition-colors text-sm "
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="w-full">
          {filteredAndSortedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 px-4 text-center bg-white dark:bg-neutral-900 rounded-[30px] border border-emerald-50 dark:border-neutral-800 card-shadow">
              <Leaf className="w-16 h-16 text-emerald-200 dark:text-emerald-900/50 mb-6" />
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">No products found</h3>
              <p className="text-neutral-500 dark:text-neutral-400 max-w-md mb-8">
                We couldn't find any products matching your current filters. Let's try adjusting them to discover something green.
              </p>
              <button 
                onClick={() => {
                  clearFilters();
                  setSearchQuery('');
                }}
                className="py-3 px-6 emerald-gradient text-white rounded-full font-semibold hover:brightness-110 transition-colors "
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAndSortedProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onViewDetails={onViewDetails}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
