import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { fetchMyBookings } from '@/lib/bookings';
import SmartImage from '@/components/SmartImage';
import type { Booking, Listing } from '@/types';
import AppHeader from '@/components/AppHeader';
import { CalendarDays, MapPin, Users, Calendar, Compass } from 'lucide-react';

interface TripsPageProps {
  onListingClick: (slug: string) => void;
  onExplore: () => void;
}

interface BookingWithListing extends Booking {
  listing?: Listing;
}

export default function TripsPage({ onListingClick, onExplore }: TripsPageProps) {
  const [bookings, setBookings] = useState<BookingWithListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const bookingData = await fetchMyBookings();
      {
        if (bookingData.length > 0) {
          const listingIds = bookingData.map((b) => b.listing_id).filter((id): id is string => Boolean(id));
          const { data: listData } = listingIds.length
            ? await supabase.from('listings').select('*').in('id', listingIds)
            : { data: [] as Listing[] };
          const listings = listData as Listing[] || [];
          const combined = bookingData.map((b) => ({
            ...b,
                  listing: listings.find((l) => l.id === b.listing_id),
          }));
          setBookings(combined);
        }
      }
      setLoading(false);
    })();
  }, []);

  const statusColors: Record<string, string> = {
    pending: 'bg-warning-50 text-warning-700',
    confirmed: 'bg-success-50 text-success-700',
    completed: 'bg-secondary-50 text-secondary-700',
    cancelled: 'bg-error-50 text-error-600',
  };

  return (
    <div className="min-h-screen pb-tabbar">
      <AppHeader title="My Trips" />
      <div className="px-5 md:px-8 pt-4 max-w-3xl mx-auto">
        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => <div key={i} className="h-32 bg-ink-100 rounded-2xl animate-pulse" />)}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-ink-100 flex items-center justify-center mx-auto mb-4">
              <CalendarDays className="w-8 h-8 text-ink-400" />
            </div>
            <h2 className="font-display font-semibold text-lg text-ink-900 mb-1">No trips booked yet</h2>
            <p className="text-sm text-ink-500 mb-6">Booking requests made on this device will appear here.</p>
            <button onClick={onExplore} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary-500 text-white text-sm font-semibold active:scale-95 transition-transform">
              <Compass className="w-4 h-4" /> Explore experiences
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                onClick={() => booking.listing && onListingClick(booking.listing.slug)}
                className="bg-white rounded-2xl overflow-hidden border border-ink-100 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
              >
                {(booking.listing || booking.listing_title) && (
                  <div className="flex gap-3 p-3">
                    {booking.listing && <SmartImage srcs={[booking.listing.image_url, ...(booking.listing.gallery ?? [])]} className="w-20 h-20 rounded-xl object-cover shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-sm text-ink-900 line-clamp-1 mb-1">{booking.listing?.title ?? booking.listing_title}</h3>
                      {booking.listing && <span className="text-xs text-ink-400 flex items-center gap-1 mb-1"><MapPin className="w-3 h-3" /> {booking.listing.location}</span>}
                      {booking.option_name && <span className="block text-[11px] text-ink-500 mb-1 line-clamp-1">{booking.option_name}</span>}
                      <span className="font-display font-bold text-primary-600 text-sm">
                        {Number(booking.total_price) > 0 ? `$${Number(booking.total_price).toFixed(2)}` : 'Quote pending'}
                      </span>
                    </div>
                  </div>
                )}
                <div className="px-3 pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${statusColors[booking.status] || 'bg-ink-100 text-ink-600'}`}>
                      {booking.status}
                    </span>
                    <span className="text-xs text-ink-400 font-mono">
                      #{booking.id.slice(0, 8).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(booking.travel_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {booking.number_of_guests} {booking.number_of_guests === 1 ? 'guest' : 'guests'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
