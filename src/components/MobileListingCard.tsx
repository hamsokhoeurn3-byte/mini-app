import { Star, MapPin, Heart, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { Listing } from '@/types';
import { toggleSaved, isSaved, notifySavedChange } from '@/lib/saved';
import { cardPrice } from '@/lib/pricing';
import SmartImage from '@/components/SmartImage';

interface MobileListingCardProps {
  listing: Listing;
  onClick: () => void;
  variant?: 'grid' | 'horizontal';
}

function Rating({ listing }: { listing: Listing }) {
  if (!listing.rating || listing.rating <= 0) return null;
  return (
    <>
      <Star className="w-3 h-3 fill-accent-400 text-accent-400" />
      <span className="text-xs font-semibold text-ink-800">{Number(listing.rating).toFixed(1)}</span>
      {listing.review_count > 0 && <span className="text-xs text-ink-400">({listing.review_count} reviews)</span>}
    </>
  );
}

export default function MobileListingCard({ listing, onClick, variant = 'grid' }: MobileListingCardProps) {
  const [saved, setSaved] = useState(isSaved(listing.id));
  const price = cardPrice(listing);
  const localHotelImage = listing.category?.slug === 'accommodation'
    ? `/hotels/${listing.slug}/main.webp`
    : undefined;
  const localTransportImage = listing.category?.slug === 'transport'
    ? listing.slug === 'intercity-bus-minivan' ? '/images/transport-bus.webp' : '/images/transport-minivan.webp'
    : undefined;
  const images = [localHotelImage, listing.image_url, ...(listing.gallery ?? []), localTransportImage];

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(toggleSaved(listing.id));
    notifySavedChange();
  };

  if (variant === 'horizontal') {
    return (
      <article
        onClick={onClick}
        className="flex gap-3 bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform cursor-pointer border border-ink-100 shrink-0 w-72"
      >
        <div className="relative w-28 h-28 shrink-0 bg-ink-100">
          <SmartImage srcs={images} alt={listing.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 py-3 pr-3 min-w-0">
          <div className="flex items-center gap-1 mb-1 min-h-[18px]">
            <Rating listing={listing} />
          </div>
          <h3 className="font-display font-semibold text-sm text-ink-900 line-clamp-2 mb-1">{listing.title}</h3>
          <p className="text-xs text-ink-400 flex items-center gap-1 mb-2 line-clamp-1">
            <MapPin className="w-3 h-3 shrink-0" /> {listing.location}
          </p>
          <span className="text-base font-display font-bold text-red-600">
            {price.amount}
            <span className="text-[10px] text-ink-400 font-normal ml-1">{price.unit}</span>
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform border border-ink-100"
    >
      <div className="relative h-60 overflow-hidden bg-ink-100">
        <SmartImage srcs={images} alt={listing.title} className="w-full h-full object-cover" />
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-[10px] font-semibold text-ink-700 shadow-sm">
          <MapPin className="w-3 h-3 text-ink-600" />
          <span className="whitespace-nowrap">{listing.location}</span>
        </div>
        <button
          onClick={handleSave}
          aria-label={saved ? 'Remove from saved' : 'Save'}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur flex items-center justify-center active:scale-90 transition-transform shadow-sm"
        >
          <Heart className={`w-5 h-5 ${saved ? 'fill-red-500 text-red-500' : 'text-ink-500'}`} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-1.5 min-h-[18px]">
          <Rating listing={listing} />
        </div>
        <h3 className="font-display font-semibold text-base text-ink-900 leading-snug mb-1 line-clamp-2">{listing.title}</h3>
        <p className="text-xs text-ink-500 line-clamp-1 mb-3">{listing.short_description}</p>
        <div className="flex items-center justify-between pt-3 border-t border-ink-50">
          <div>
            <span className="text-xl font-display font-bold text-red-600">{price.amount}</span>
            <span className="text-[10px] text-ink-400 font-normal ml-1">{price.unit}</span>
          </div>
          <button onClick={onClick} className="w-8 h-8 rounded-full bg-ink-900 text-white flex items-center justify-center active:scale-95 transition-transform">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
