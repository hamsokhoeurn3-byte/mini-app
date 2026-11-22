import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { fetchMyBookings } from '@/lib/bookings';
import SmartImage from '@/components/SmartImage';
import ContactLinks from '@/components/ContactLinks';
import type { Booking, Listing } from '@/types';
import { CheckCircle2, Calendar, Users, MapPin, Mail, Phone, Compass, Home } from 'lucide-react';

interface MobileConfirmationProps {
  bookingId: string;
  onNavigateHome: () => void;
  onExplore: () => void;
}

export default function MobileConfirmation({ bookingId, onNavigateHome, onExplore }: MobileConfirmationProps) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const bookingData = (await fetchMyBookings()).find((b) => b.id === bookingId);
      if (bookingData) {
        setBooking(bookingData);
        const { data: listData } = await supabase.from('listings').select('*').eq('id', bookingData.listing_id).maybeSingle();
        if (listData) setListing(listData as Listing);
      }
      setLoading(false);
    })();
  }, [bookingId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pb-tabbar">
        <div className="w-8 h-8 border-3 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-tabbar">
      <div className="max-w-md mx-auto px-5 pt-8">
        {/* Success */}
        <div className="text-center mb-6 animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-success-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-11 h-11 text-success-600" />
          </div>
          <h1 className="font-display font-bold text-2xl text-ink-900 mb-2">Booking requested!</h1>
          <p className="text-sm text-ink-500">We'll confirm availability and the final price by email or message — usually within a few hours. No payment is needed today.</p>
        </div>

        {!booking && (
          <p className="text-sm text-ink-500 text-center mb-6">We couldn't load this booking on this device, but your request was sent. Message us if you need help.</p>
        )}

        {booking && (
          <div className="bg-white rounded-2xl border border-ink-100 shadow-sm overflow-hidden animate-slide-up">
            {/* Status & ID */}
            <div className="flex items-center justify-between p-4 border-b border-ink-100">
              <div>
                <span className="text-[10px] text-ink-400 uppercase tracking-wide">Booking ID</span>
                <p className="font-mono text-sm text-ink-700 mt-0.5">#{booking.id.slice(0, 8).toUpperCase()}</p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-warning-50 text-warning-700 text-xs font-semibold">
                Pending
              </span>
            </div>

            {/* Listing */}
            {listing && (
              <div className="flex gap-3 p-4">
                <SmartImage srcs={[listing.image_url, ...(listing.gallery ?? [])]} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-display font-semibold text-base text-ink-900 mb-1 line-clamp-2">{listing.title}</h2>
                  <span className="text-xs text-ink-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {listing.location}
                  </span>
                  {booking.option_name && <p className="text-xs text-ink-500 mt-1">{booking.option_name}</p>}
                </div>
              </div>
            )}

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-px bg-ink-100">
              <div className="bg-white p-4">
                <div className="flex items-center gap-1.5 text-ink-400 text-[10px] uppercase tracking-wide mb-1">
                  <Calendar className="w-3 h-3" /> Date
                </div>
                <p className="text-sm font-medium text-ink-800">
                  {new Date(booking.travel_date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  {booking.end_date && ` → ${new Date(booking.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                </p>
              </div>
              <div className="bg-white p-4">
                <div className="flex items-center gap-1.5 text-ink-400 text-[10px] uppercase tracking-wide mb-1">
                  <Users className="w-3 h-3" /> Guests
                </div>
                <p className="text-sm font-medium text-ink-800">{booking.number_of_guests}</p>
              </div>
              <div className="bg-white p-4">
                <div className="flex items-center gap-1.5 text-ink-400 text-[10px] uppercase tracking-wide mb-1">
                  <Mail className="w-3 h-3" /> Email
                </div>
                <p className="text-sm font-medium text-ink-800 truncate">{booking.traveler_email}</p>
              </div>
              <div className="bg-white p-4">
                <div className="flex items-center gap-1.5 text-ink-400 text-[10px] uppercase tracking-wide mb-1">
                  <Phone className="w-3 h-3" /> Phone
                </div>
                <p className="text-sm font-medium text-ink-800">{booking.traveler_phone}</p>
              </div>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between p-4 bg-primary-50">
              <span className="font-display font-semibold text-ink-900">{Number(booking.total_price) > 0 ? 'Estimated total' : 'Price'}</span>
              <span className="font-display font-bold text-xl text-primary-600">{Number(booking.total_price) > 0 ? `$${Number(booking.total_price).toFixed(2)}` : 'Quote coming'}</span>
            </div>

            {booking.special_requests && (
              <div className="p-4 border-t border-ink-100">
                <span className="text-[10px] text-ink-400 uppercase tracking-wide">Special requests</span>
                <p className="text-sm text-ink-700 mt-1">{booking.special_requests}</p>
              </div>
            )}
          </div>
        )}

        {booking && (
          <div className="mt-6">
            <p className="text-xs text-ink-500 text-center mb-2">Want a faster reply? Message us with your booking ID.</p>
            <ContactLinks message={`Hello TOS Travel, my booking request ID is #${booking.id.slice(0, 8).toUpperCase()}${listing ? ` (${listing.title})` : ''}.`} />
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button onClick={onExplore} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary-500 text-white font-semibold text-sm active:scale-95 transition-transform">
            <Compass className="w-4 h-4" /> Explore more
          </button>
          <button onClick={onNavigateHome} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-ink-100 text-ink-700 font-medium text-sm active:scale-95 transition-transform">
            <Home className="w-4 h-4" /> Home
          </button>
        </div>
      </div>
    </div>
  );
}
