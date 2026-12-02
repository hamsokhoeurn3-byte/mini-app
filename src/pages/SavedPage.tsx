import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Listing } from '@/types';
import MobileListingCard from '@/components/MobileListingCard';
import AppHeader from '@/components/AppHeader';
import { subscribeSaved, getSavedIds } from '@/lib/saved';
import { LOCAL_LISTINGS } from '@/lib/localCatalog';
import { Heart, Compass } from 'lucide-react';

interface SavedPageProps {
  onListingClick: (slug: string) => void;
  onExplore: () => void;
}

export default function SavedPage({ onListingClick, onExplore }: SavedPageProps) {
  const [savedIds, setSavedIds] = useState<string[]>(getSavedIds());
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const unsub = subscribeSaved(() => {
      setSavedIds(getSavedIds());
    });
    return unsub;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadError(false);
      const ids = getSavedIds();
      if (ids.length === 0) {
        setListings([]);
        setLoading(false);
        return;
      }
      const { data, error } = await supabase.from('listings').select('*, category:categories(*)').in('id', ids).eq('active', true);
      if (cancelled) return;
      const availableListings = [
        ...((data ?? []) as Listing[]),
        ...LOCAL_LISTINGS.filter((listing) => ids.includes(listing.id)),
      ];
      if (error && availableListings.length === 0) {
        setListings([]);
        setLoadError(true);
      } else {
        // Keep the saved order instead of relying on the database's result order.
        const byId = new Map(availableListings.map((listing) => [listing.id, listing]));
        setListings(ids.map((id) => byId.get(id)).filter((listing): listing is Listing => Boolean(listing)));
      }
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [savedIds]);

  return (
    <div className="min-h-screen pb-tabbar">
      <AppHeader title="Saved" />
      <div className="px-5 md:px-8 pt-4 max-w-5xl mx-auto">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-64 bg-ink-100 rounded-2xl animate-pulse" />)}
          </div>
        ) : loadError ? (
          <div className="text-center py-20">
            <h2 className="font-display font-semibold text-lg text-ink-900 mb-1">Saved experiences couldn’t load</h2>
            <p className="text-sm text-ink-500">Please check your connection and try again.</p>
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-ink-100 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-ink-400" />
            </div>
            <h2 className="font-display font-semibold text-lg text-ink-900 mb-1">No saved experiences yet</h2>
            <p className="text-sm text-ink-500 mb-6">Tap the heart icon on any experience to save it here.</p>
            <button onClick={onExplore} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-500 text-white text-sm font-semibold active:scale-95 transition-transform">
              <Compass className="w-4 h-4" /> Explore experiences
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-ink-500 mb-3">{listings.length} saved {listings.length === 1 ? 'experience' : 'experiences'}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {listings.map((listing) => (
                <MobileListingCard key={listing.id} listing={listing} onClick={() => onListingClick(listing.slug)} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
