import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Listing, Category } from '@/types';
import MobileListingCard from '@/components/MobileListingCard';
import { Search, Compass, BedDouble, Car, Sparkles, MapPin, ArrowRight, ShieldCheck, Users, Headphones, BadgeDollarSign, MessageCircle } from 'lucide-react';
import SmartImage from '@/components/SmartImage';
import { BRAND, whatsappLink } from '@/lib/brand';
import { LOCAL_CATEGORIES, LOCAL_LISTINGS } from '@/lib/localCatalog';

interface MobileHomeProps {
  onListingClick: (slug: string) => void;
  onExplore: (categorySlug?: string, search?: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass,
  BedDouble,
  Car,
  Sparkles,
};

export default function MobileHome({ onListingClick, onExplore }: MobileHomeProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [featured, setFeatured] = useState<Listing[]>([]);
  const [topRated, setTopRated] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    (async () => {
      const [catRes, featRes, topRes] = await Promise.all([
        supabase.from('categories').select('*').order('name'),
        supabase.from('listings').select('*, category:categories(*)').eq('active', true).eq('featured', true).order('rating', { ascending: false }).limit(8),
        supabase.from('listings').select('*, category:categories(*)').eq('active', true).order('rating', { ascending: false }).limit(10),
      ]);
      const hasRemoteListings = Boolean(topRes.data?.length || featRes.data?.length);
      setCategories(hasRemoteListings && catRes.data?.length ? catRes.data : LOCAL_CATEGORIES);
      setFeatured(featRes.data?.length ? featRes.data as Listing[] : LOCAL_LISTINGS.filter((item) => item.featured));
      setTopRated(topRes.data?.length ? topRes.data as Listing[] : LOCAL_LISTINGS.slice(0, 10));
      setLoading(false);
    })();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onExplore(undefined, searchValue.trim() || undefined);
  };

  return (
    <div className="pb-tabbar animate-fade-in max-w-5xl mx-auto">
      {/* Hero */}
      <div className="relative h-[340px] md:h-[600px] overflow-hidden bg-gradient-to-br from-secondary-900 via-secondary-700 to-primary-600">
        <SmartImage
          srcs={['https://images.pexels.com/photos/3217663/pexels-photo-3217663.jpeg?auto=compress&cs=tinysrgb&w=1200']}
          alt="Sunrise over Angkor Wat"
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-900/30 to-ink-50" />
        <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-10 w-full">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 w-fit mb-3">
            <MapPin className="w-3.5 h-3.5 text-primary-300" />
            <span className="text-xs text-white font-medium">Small groups · max 10 guests</span>
          </div>
          <h1 className="font-display font-bold text-3xl md:text-5xl text-white leading-tight mb-1">
            Discover <span className="text-primary-400">Siem Reap</span>
          </h1>
          <p className="text-sm md:text-lg text-white/85 mb-4">
            Tours, stays & transport with your local team
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Try 'sunrise', 'Kulen' or 'Vespa'..."
                className="w-full pl-9 pr-3 py-3 md:py-4 rounded-xl text-sm md:text-base bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <button
              type="submit"
              className="px-5 md:px-8 rounded-xl bg-primary-500 text-white font-semibold text-sm md:text-base shadow-lg active:scale-95 transition-transform"
            >
              Go
            </button>
          </form>
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 pt-6 max-w-6xl mx-auto w-full">
        <h2 className="font-display font-semibold text-lg md:text-2xl text-ink-900 mb-3">What are you looking for?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Compass;
            const gradients = [
              'from-primary-400 to-primary-600',
              'from-secondary-400 to-secondary-600',
              'from-success-400 to-success-600',
              'from-accent-400 to-accent-600',
            ];
            return (
              <button
                key={cat.id}
                onClick={() => onExplore(cat.slug)}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-ink-100 active:scale-95 transition-transform text-left"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradients[i % 4]} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-sm text-ink-900">{cat.name}</h3>
                  <p className="text-[11px] text-ink-400 line-clamp-1">{cat.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured */}
      <div className="pt-8">
        <div className="flex items-center justify-between px-5 mb-3 max-w-6xl mx-auto w-full">
          <h2 className="font-display font-semibold text-lg md:text-2xl text-ink-900">Featured experiences</h2>
          <button onClick={() => onExplore()} className="text-sm text-primary-600 font-medium flex items-center gap-0.5">
            See all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 snap-x-mandatory">
          {loading
            ? [1, 2, 3].map((i) => <div key={i} className="w-72 h-44 bg-ink-100 rounded-2xl animate-pulse shrink-0" />)
            : featured.map((listing) => (
                <div key={listing.id} className="snap-center shrink-0">
                  <MobileListingCard listing={listing} onClick={() => onListingClick(listing.slug)} variant="horizontal" />
                </div>
              ))}
        </div>
      </div>

      {/* Value props */}
      <div className="px-5 pt-8 max-w-6xl mx-auto w-full">
        <h2 className="font-display font-semibold text-lg md:text-2xl text-ink-900 mb-3">Why TOS Travel</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {[
            { icon: Users, title: 'Curated small groups', desc: 'Signature tours with no more than 10 guests', color: 'primary' },
            { icon: ShieldCheck, title: 'Local, licensed guides', desc: 'Siem Reap experts who know Angkor beyond the guidebook', color: 'success' },
            { icon: BadgeDollarSign, title: 'Competitive prices', desc: 'Pay nothing today — we confirm the final price first', color: 'accent' },
            { icon: Headphones, title: 'Support 24/7', desc: `WhatsApp or call ${BRAND.phoneDisplay}`, color: 'secondary' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-ink-100">
                <div className={`w-10 h-10 rounded-xl bg-${item.color}-50 flex items-center justify-center shrink-0`}>
                  <Icon className={`w-5 h-5 text-${item.color}-600`} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm text-ink-900">{item.title}</h3>
                  <p className="text-xs text-ink-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top rated grid */}
      <div className="px-5 pt-8 max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-semibold text-lg md:text-2xl text-ink-900">Top rated</h2>
          <button onClick={() => onExplore()} className="text-sm text-primary-600 font-medium flex items-center gap-0.5">
            See all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {loading
            ? [1, 2, 3, 4].map((i) => <div key={i} className="h-64 bg-ink-100 rounded-2xl animate-pulse" />)
            : topRated.slice(0, 8).map((listing) => (
                <MobileListingCard key={listing.id} listing={listing} onClick={() => onListingClick(listing.slug)} />
              ))}
        </div>
      </div>

      {/* CTA banner */}
      <div className="px-5 pt-8 pb-4 max-w-6xl mx-auto w-full">
        <div className="rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 p-6 md:p-10 text-center max-w-3xl mx-auto">
          <MessageCircle className="w-8 h-8 text-white mx-auto mb-2" />
          <h2 className="font-display font-bold text-xl text-white mb-1">Plan your trip with us</h2>
          <p className="text-white/90 text-sm mb-4">Tell us your dates and interests — we'll arrange tours, stays and transport.</p>
          <a href={whatsappLink('Hello TOS Travel, I would like to plan a trip.')} target="_blank" rel="noreferrer"
            className="inline-block mb-2.5 px-6 py-3 rounded-xl bg-[#25D366] text-white font-semibold text-sm active:scale-95 transition-transform">
            Chat on WhatsApp
          </a><br />
          <button
            onClick={() => onExplore()}
            className="px-6 py-3 rounded-xl bg-white text-primary-600 font-semibold text-sm active:scale-95 transition-transform"
          >
            Browse all experiences
          </button>
        </div>
      </div>
    </div>
  );
}
