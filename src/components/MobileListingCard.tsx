import { Star, MapPin, Clock, Heart } from 'lucide-react';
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
      <Star className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
      <span className="text-xs font-semibold text-ink-800">{Number(listing.rating).toFixed(1)}</span>
      {listing.review_count > 0 && <span className="text-xs text-ink-400">({listing.review_count})</span>}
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
          <span className="text-base font-display font-bold text-primary-600">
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
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform border border-ink-100"
    >
      <div className="relative h-48 md:h-56 overflow-hidden bg-ink-100">
        <SmartImage srcs={images} alt={listing.title} className="w-full h-full object-cover" />
        <div className="absolute top-2.5 left-2.5 max-w-[70%] truncate px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-[10px] font-semibold text-ink-700">
          {listing.location}
        </div>
        <button
          onClick={handleSave}
          aria-label={saved ? 'Remove from saved' : 'Save'}
          className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center active:scale-90 transition-transform"
        >
          <Heart className={`w-5 h-5 ${saved ? 'fill-error-500 text-error-500' : 'text-ink-400'}`} />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-1.5 min-h-[18px]">
          <Rating listing={listing} />
          {listing.duration && (
            <span className="text-xs text-ink-400 flex items-center gap-0.5 ml-auto">
              <Clock className="w-3 h-3" /> {listing.duration}
            </span>
          )}
        </div>
        <h3 className="font-display font-semibold text-base text-ink-900 leading-snug mb-1 line-clamp-2">{listing.title}</h3>
        <p className="text-xs text-ink-500 line-clamp-2 mb-3">{listing.short_description}</p>
        <div className="flex items-end justify-between pt-3 border-t border-ink-50">
          <div>
            <span className="text-xl font-display font-bold text-primary-600">{price.amount}</span>
            <span className="text-[10px] text-ink-400 ml-1">{price.unit}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
