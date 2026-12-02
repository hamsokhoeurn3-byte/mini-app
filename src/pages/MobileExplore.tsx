import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/supabase';
import type { Listing, Category } from '@/types';
import MobileListingCard from '@/components/MobileListingCard';
import AppHeader from '@/components/AppHeader';
import { LOCAL_CATEGORIES, LOCAL_LISTINGS } from '@/lib/localCatalog';
import { Search, SlidersHorizontal, X, Compass, BedDouble, Car, Sparkles, Star } from 'lucide-react';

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

  const activeCatName = categories.find((c) => c.slug === activeCategory)?.name;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchInput.trim() || undefined);
  };

  return (
    <div className="min-h-screen pb-tabbar">
      <div className="max-w-5xl mx-auto">
      <AppHeader title={activeCatName || 'Explore'} />

      {/* Search bar */}
      <div className="sticky top-14 z-30 bg-white/95 backdrop-blur px-5 py-3 border-b border-ink-100">
        <div className="max-w-5xl mx-auto">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search tours, hotels, rides..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl text-sm bg-ink-50 border border-ink-100 focus:outline-none focus:bg-white focus:border-primary-300"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="w-11 h-11 rounded-xl bg-ink-50 border border-ink-100 flex items-center justify-center shrink-0 active:scale-95 transition-transform"
          >
            <SlidersHorizontal className="w-4 h-4 text-ink-600" />
          </button>
        </form>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 px-5 py-3 overflow-x-auto no-scrollbar justify-start md:justify-center">
        <button
          onClick={() => onCategoryChange(undefined)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            !activeCategory ? 'bg-primary-500 text-white' : 'bg-white text-ink-600 border border-ink-200'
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
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat.slug ? 'bg-primary-500 text-white' : 'bg-white text-ink-600 border border-ink-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Sort bar */}
      <div className="flex items-center justify-between px-5 py-2">
        <span className="text-sm text-ink-500">
          {loading ? 'Loading...' : `${filtered.length} results`}
        </span>
        <button
          onClick={() => setShowSort(!showSort)}
          className="text-sm font-medium text-ink-700 flex items-center gap-1"
        >
          {sortBy === 'rating' && 'Top rated'}
          {sortBy === 'price-low' && 'Price: Low'}
          {sortBy === 'price-high' && 'Price: High'}
          {sortBy === 'reviews' && 'Most reviewed'}
        </button>
      </div>

      {/* Sort dropdown */}
      {showSort && (
        <div className="px-5 mb-2 animate-slide-up">
          <div className="bg-white rounded-xl border border-ink-200 shadow-sm overflow-hidden">
            {[
              { key: 'rating' as SortOption, label: 'Top rated' },
              { key: 'price-low' as SortOption, label: 'Price: Low to High' },
              { key: 'price-high' as SortOption, label: 'Price: High to Low' },
              { key: 'reviews' as SortOption, label: 'Most reviewed' },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => { setSortBy(opt.key); setShowSort(false); }}
                className={`w-full px-4 py-3 text-left text-sm flex items-center justify-between ${
                  sortBy === opt.key ? 'text-primary-600 font-semibold bg-primary-50' : 'text-ink-700 hover:bg-ink-50'
                }`}
              >
                {opt.label}
                {sortBy === opt.key && <Star className="w-4 h-4 fill-primary-500 text-primary-500" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      {showFilters && (
        <div className="px-5 mb-3 animate-slide-up">
          <div className="p-4 rounded-xl bg-white border border-ink-200 shadow-sm">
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
      )}

      {/* Listings */}
      <div className="px-5 pt-2 max-w-5xl mx-auto">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-64 bg-ink-100 rounded-2xl animate-pulse" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-14 h-14 rounded-full bg-ink-100 flex items-center justify-center mx-auto mb-3">
              <Search className="w-7 h-7 text-ink-400" />
            </div>
            <h3 className="font-display font-semibold text-base text-ink-900 mb-1">No results found</h3>
            <p className="text-sm text-ink-500 mb-4">Try adjusting your filters.</p>
            <button
              onClick={() => { setMaxPrice(MAX_PRICE); onCategoryChange(undefined); setSearchInput(''); onSearchChange(undefined); }}
              className="px-5 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-medium"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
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
