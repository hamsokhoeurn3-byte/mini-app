import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { fetchMyBookings } from '@/lib/bookings';
import type { Booking, Listing } from '@/types';
import { CheckCircle2 } from 'lucide-react';

interface MobileConfirmationProps {
  bookingId: string;
  onExplore: () => void;
}

export default function MobileConfirmation({ bookingId, onExplore }: MobileConfirmationProps) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const bookingData = (await fetchMyBookings()).find((b) => b.id === bookingId);
      if (bookingData) {
        setBooking(bookingData);
        if (bookingData.listing_id) {
          const { data: listData } = await supabase.from('listings').select('*').eq('id', bookingData.listing_id).maybeSingle();
          if (listData) setListing(listData as Listing);
        }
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

  const listingName = listing?.title ?? booking?.listing_title ?? 'booking request';
  const firstName = booking?.traveler_name.trim().split(/\s+/)[0];

  return (
    <div className="min-h-screen px-4 pt-5 pb-tabbar">
      <section className="mx-auto max-w-2xl rounded-3xl border border-[#b9dfcb] bg-[#f2f8f4] px-5 py-10 text-center animate-scale-in sm:px-10 sm:py-12">
        <CheckCircle2 className="mx-auto mb-5 h-14 w-14 text-[#326d56]" strokeWidth={2} />
        <h1 className="mb-3 font-serif text-2xl font-bold text-[#203d32] sm:text-3xl">Booking request received!</h1>
        <p className="mx-auto max-w-lg text-base leading-7 text-[#9b5e49] sm:text-lg">
          Thank you{firstName ? `, ${firstName}` : ''}. We will confirm your {listingName} request by email at{' '}
          <strong className="break-all font-semibold">{booking?.traveler_email ?? 'your email address'}</strong> shortly.
        </p>
        <button
          onClick={onExplore}
          className="mt-8 rounded-full bg-[#285b49] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#204b3c] active:scale-95"
        >
          Make another request
        </button>
      </section>
    </div>
  );
}
