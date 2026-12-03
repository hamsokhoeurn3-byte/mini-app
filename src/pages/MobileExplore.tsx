import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import type { Listing, Category } from '@/types';
import MobileListingCard from '@/components/MobileListingCard';
import { LOCAL_CATEGORIES, LOCAL_LISTINGS } from '@/lib/localCatalog';
import { Search, SlidersHorizontal, X, Compass, BedDouble, Car, Sparkles, Star, ChevronDown } from 'lucide-react';

interface MobileExploreProps {
  categorySlug?: string;
  search?: string;
  onListingClick: (slug: string) => void;
  onCategoryChange: (slug?: string) => void;
  onSearchChange: (search?: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  BedDouble,
  Car,
  Sparkles,
};

const MAX_PRICE = 300; // slider maximum means "no limit"

type SortOption = 'rating' | 'price-low' | 'price-high' | 'reviews';

export default function MobileExplore({
  categorySlug,
  search,
  onListingClick,
  onCategoryChange,
  onSearchChange,
}: MobileExploreProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(search || '');
  const [activeCategory, setActiveCategory] = useState<string | undefined>(categorySlug);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);

  useEffect(() => {
    setActiveCategory(categorySlug);
    setSearchInput(search || '');
  }, [categorySlug, search]);

  useEffect(() => {
    (async () => {
      const [catRes, listRes] = await Promise.all([
        supabase.from('categories').select('*').order('name'),
        supabase.from('listings').select('*, category:categories(*)').eq('active', true).order('rating', { ascending: false }),
      ]);
      const hasRemoteListings = Boolean(listRes.data?.length);
      setCategories(hasRemoteListings && catRes.data?.length ? catRes.data : LOCAL_CATEGORIES);
      setListings(hasRemoteListings ? listRes.data as Listing[] : LOCAL_LISTINGS);
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(() => {
    let result = [...listings];
    if (activeCategory) {
      const cat = categories.find((c) => c.slug === activeCategory);
      if (cat) result = result.filter((l) => l.category_id === cat.id);
    }
    const q = searchInput.toLowerCase().trim();
    if (q) {
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.short_description.toLowerCase().includes(q) ||
          l.location.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q)
      );
    }
    if (maxPrice < MAX_PRICE) result = result.filter((l) => l.price <= maxPrice);
    switch (sortBy) {
      case 'price-low': result.sort((a, b) => (a.price || Infinity) - (b.price || Infinity)); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'reviews': result.sort((a, b) => b.review_count - a.review_count); break;
      default: result.sort((a, b) => b.rating - a.rating || Number(b.featured) - Number(a.featured));
    }
    return result;
  }, [listings, categories, activeCategory, searchInput, maxPrice, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchInput.trim() || undefined);
  };

  return (
    <div className="min-h-screen pb-tabbar">
      {/* Hero banner */}
      <div className="relative h-[320px] md:h-[400px] bg-gradient-to-br from-ink-50 to-ink-100 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[url('https://images.pexels.com/photos/3217663/pexels-photo-3217663.jpeg?auto=compress&cs=tinysrgb&w=2000')] bg-cover bg-center opacity-60 animate-float" />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-ink-50/80 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 px-5 pt-16 pb-12 md:px-10 md:pt-24 md:pb-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-display font-bold text-3xl md:text-5xl text-ink-900 mb-3 tracking-tight animate-slide-up">Explore</h1>
            <p className="text-lg md:text-xl text-ink-600 max-w-2xl animate-slide-up animate-delay-100">
              Discover the best tours and unforgettable experiences in Cambodia
            </p>
          </div>
        </div>
      </div>
      <div className="px-5 pt-6 md:px-10 md:pt-10">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSearch} className="relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search tours, hotels, cities..."
                className="w-full pl-12 pr-10 py-4 rounded-2xl text-base bg-white border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-ink-50 border border-ink-200 flex items-center justify-center shrink-0 active:scale-95 transition-transform"
              >
                <SlidersHorizontal className="w-5 h-5 text-ink-600" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Category pills */}
      <div className="px-5 pt-6 md:px-10 md:pt-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            <button
              onClick={() => onCategoryChange(undefined)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                !activeCategory ? 'bg-ink-900 text-white' : 'bg-white text-ink-600 border border-ink-200 shadow-sm'
              }`}
            >
              All
            </button>
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Compass;
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategoryChange(cat.slug)}
                  className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat.slug ? 'bg-ink-900 text-white' : 'bg-white text-ink-600 border border-ink-200 shadow-sm'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sort bar */}
      <div className="px-5 pt-4 md:px-10 md:pt-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <span className="text-sm text-ink-500">
            {loading ? 'Loading...' : `${filtered.length} results`}
          </span>
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="flex items-center gap-1 px-4 py-2.5 rounded-xl bg-white border border-ink-200 text-sm font-medium text-ink-700 shadow-sm active:scale-95 transition-transform"
            >
              {sortBy === 'rating' && 'Top rated'}
              {sortBy === 'price-low' && 'Price: Low'}
              {sortBy === 'price-high' && 'Price: High'}
              {sortBy === 'reviews' && 'Most reviewed'}
              <ChevronDown className="w-4 h-4 text-ink-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Sort dropdown */}
      {showSort && (
        <div className="px-5 mb-4 md:px-10 md:mb-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl border border-ink-200 shadow-sm overflow-hidden animate-slide-up">
            {[
              { key: 'rating' as SortOption, label: 'Top rated' },
              { key: 'price-low' as SortOption, label: 'Price: Low to High' },
              { key: 'price-high' as SortOption, label: 'Price: High to Low' },
              { key: 'reviews' as SortOption, label: 'Most reviewed' },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => { setSortBy(opt.key); setShowSort(false); }}
                className={`w-full px-5 py-3 text-left text-sm flex items-center justify-between ${
                  sortBy === opt.key ? 'text-primary-600 font-semibold bg-primary-50' : 'text-ink-700 hover:bg-ink-50'
                }`}
              >
                {opt.label}
                {sortBy === opt.key && <Star className="w-4 h-4 fill-primary-500 text-primary-500" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Filters */}
      {showFilters && (
        <div className="px-5 mb-4 md:px-10 md:mb-6">
          <div className="max-w-4xl mx-auto">
            <div className="p-5 rounded-xl bg-white border border-ink-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-sm text-ink-900">Filters</h3>
              <button
                onClick={() => { setMaxPrice(MAX_PRICE); onCategoryChange(undefined); setSearchInput(''); onSearchChange(undefined); }}
                className="text-xs text-primary-600 flex items-center gap-0.5"
              >
                <X className="w-3.5 h-3.5" /> Clear
              </button>
            </div>
            <label className="block text-sm font-medium text-ink-700 mb-2">
              Max price: <span className="text-primary-600 font-bold">{maxPrice >= MAX_PRICE ? 'Any' : `$${maxPrice}`}</span>
            </label>
            <input
              type="range" min={10} max={MAX_PRICE} step={5} value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary-500"
            />
            <div className="flex justify-between text-xs text-ink-400 mt-1">
              <span>$10</span><span>Any price</span>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Listings */}
      <div className="px-5 pt-6 md:px-10 md:pt-8">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-80 bg-ink-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-ink-100 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-ink-400" />
              </div>
              <h3 className="font-display font-semibold text-lg text-ink-900 mb-2">No results found</h3>
              <p className="text-sm text-ink-500 mb-6">Try adjusting your filters.</p>
              <button
                onClick={() => { setMaxPrice(MAX_PRICE); onCategoryChange(undefined); setSearchInput(''); onSearchChange(undefined); }}
                className="px-6 py-3 rounded-xl bg-ink-900 text-white text-sm font-semibold"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((listing) => (
                <MobileListingCard key={listing.id} listing={listing} onClick={() => onListingClick(listing.slug)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
