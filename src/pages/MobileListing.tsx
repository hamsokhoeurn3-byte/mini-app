import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Listing, Review } from '@/types';
import StarRating from '@/components/StarRating';
import SmartImage from '@/components/SmartImage';
import ContactLinks from '@/components/ContactLinks';
import { addMyBookingId, newBookingId } from '@/lib/bookings';
import { calcTotal, cardPrice, isDated, isPerPerson, money, nightsBetween, optionPrice } from '@/lib/pricing';
import { getSavedIds, toggleSaved, notifySavedChange } from '@/lib/saved';
import { getLocalListing } from '@/lib/localCatalog';
import {
  ChevronLeft,
  MapPin,
  Clock,
  Users,
  Star,
  Check,
  X,
  Calendar,
  Minus,
  Plus,
  Loader2,
  Heart,
  Share,
  CheckCircle2,
} from 'lucide-react';

interface MobileListingProps {
  slug: string;
  onBack: () => void;
  onBookingConfirmed: (bookingId: string) => void;
}

export default function MobileListing({ slug, onBack, onBookingConfirmed }: MobileListingProps) {
  const [listing, setListing] = useState<Listing | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [showBookingSheet, setShowBookingSheet] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);

  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', endDate: '', guests: 2, requests: '',
  });
  const [optionIdx, setOptionIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data: listData } = await supabase
        .from('listings').select('*, category:categories(*)').eq('slug', slug).maybeSingle();
      const currentListing = (listData as Listing | null) ?? getLocalListing(slug) ?? null;
      if (currentListing) {
        setListing(currentListing);
        setSaved(getSavedIds().includes(currentListing.id));
        const { data: revData } = await supabase
          .from('reviews').select('*').eq('listing_id', currentListing.id).order('created_at', { ascending: false });
        if (revData) setReviews(revData as Review[]);
      }
      setLoading(false);
    })();
  }, [slug]);

  useEffect(() => {
    const handleNativeBack = (event: Event) => {
      if (!showBookingSheet) return;
      (event as CustomEvent<{ handled: boolean }>).detail.handled = true;
      setShowBookingSheet(false);
    };
    window.addEventListener('mini-app-back', handleNativeBack);
    return () => window.removeEventListener('mini-app-back', handleNativeBack);
  }, [showBookingSheet]);

  const gallery = listing?.category?.slug === 'accommodation'
    ? [`/hotels/${listing.slug}/main.webp`, ...(listing.gallery ?? []), listing.image_url]
    : listing?.gallery?.length ? listing.gallery : (listing?.image_url ? [listing.image_url] : []);
  const today = new Date().toISOString().split('T')[0];
  const options = listing?.options ?? [];
  const option = options[optionIdx];
  const unitPrice = option ? option.price : listing?.price ?? 0;
  const unit = listing?.price_unit ?? '';
  const dated = isDated(unit);
  const days = dated ? nightsBetween(form.date, form.endDate) : 1;
  const capped = ['per night', 'per car', 'per vehicle', 'per tuk-tuk'].includes(unit);
  const guestCap = capped && option?.guests ? Math.max(1, option.guests) : 20;
  const guests = Math.min(form.guests, guestCap);
  const total = listing ? calcTotal({ unit, price: unitPrice, guests, days }) : 0;
  const isQuote = unitPrice <= 0;
  const headline = listing ? cardPrice(listing) : { amount: '', unit: '' };
  const dateLabel = unit === 'per night' ? 'Check-in' : 'Travel date';
  const endLabel = unit === 'per night' ? 'Check-out' : 'Return date';
  const quantityLabel = isPerPerson(unit) ? `${money(unitPrice)} × ${guests} guest${guests > 1 ? 's' : ''}` : dated ? `${money(unitPrice)} × ${days} ${unit === 'per night' ? 'night' : 'day'}${days > 1 ? 's' : ''}` : `${money(unitPrice)} ${unit}`;

  const handleSave = () => {
    if (!listing) return;
    const nowSaved = toggleSaved(listing.id);
    setSaved(nowSaved);
    notifySavedChange();
  };

  const handleShare = async () => {
    if (!listing) return;
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: listing.title, text: listing.short_description, url }); } catch { /* cancelled */ }
    } else {
      try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* blocked */ }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listing) return;
    setError(null);
    setSubmitting(true);
    try {
      if (dated && form.endDate && form.endDate <= form.date) {
        setError(`${endLabel} must be after ${dateLabel.toLowerCase()}.`);
        setSubmitting(false);
        return;
      }
      // Local catalog entries use synthetic IDs; bookings require the listing's
      // real UUID so the bookings.listing_id foreign key can accept the request.
      let bookingListingId: string | null = listing.id;
      if (listing.id.startsWith('local-')) {
        const { data: databaseListing, error: lookupError } = await supabase
          .from('listings').select('id').eq('slug', listing.slug).maybeSingle();
        if (lookupError) throw new Error('We could not connect to the booking service. Please try again.');
        bookingListingId = databaseListing?.id ?? null;
      }
      const id = newBookingId();
      const bookingRecord = {
        id,
        listing_id: bookingListingId,
        traveler_name: form.name.trim(),
        traveler_email: form.email.trim(),
        traveler_phone: form.phone.trim(),
        travel_date: form.date,
        end_date: dated && form.endDate ? form.endDate : null,
        option_name: option?.name ?? null,
        number_of_guests: guests,
        special_requests: form.requests.trim() || null,
        total_price: isQuote ? 0 : total,
        status: 'pending',
      };
      let { error: insertError } = await supabase.from('bookings').insert(bookingRecord);
      // Older Supabase projects may not have the optional booking columns yet.
      // Retry with the original core schema so valid listing bookings still submit.
      if (insertError && ['42703', 'PGRST204'].includes(insertError.code)) {
        const requestNotes = [
          form.requests.trim(),
          dated && form.endDate ? `${endLabel}: ${form.endDate}` : '',
          option?.name ? `Option: ${option.name}` : '',
        ].filter(Boolean).join('\n');
        const retry = await supabase.from('bookings').insert({
          id,
          listing_id: bookingListingId,
          traveler_name: form.name.trim(),
          traveler_email: form.email.trim(),
          traveler_phone: form.phone.trim(),
          travel_date: form.date,
          number_of_guests: guests,
          special_requests: requestNotes || null,
          total_price: isQuote ? 0 : total,
          status: 'pending',
        });
        insertError = retry.error;
      }
      if (insertError) {
        if (insertError.code === '23503') {
          throw new Error('This listing is not available for online booking yet. Please contact our team for help.');
        }
        throw new Error('We could not save your booking request. Please try again or contact our team.');
      }
      addMyBookingId(id);
      setShowBookingSheet(false);
      onBookingConfirmed(id);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'We could not save your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
        <h2 className="font-display font-bold text-xl text-ink-900 mb-2">Not found</h2>
        <p className="text-sm text-ink-500 mb-6">This experience may have been removed.</p>
        <button onClick={onBack} className="px-5 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-medium">
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-6 desktop-container">
      {/* Floating header */}
      <div className="fixed top-0 left-0 right-0 z-40 safe-top px-4 py-3 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-md flex items-center justify-center active:scale-90 transition-transform">
          <ChevronLeft className="w-5 h-5 text-ink-800" />
        </button>
        <div className="flex gap-2">
          {copied && <span className="self-center text-xs font-medium bg-ink-900 text-white px-2.5 py-1 rounded-full">Link copied</span>}
          <button onClick={handleShare} className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-md flex items-center justify-center active:scale-90 transition-transform">
            <Share className="w-5 h-5 text-ink-800" />
          </button>
          <button onClick={handleSave} className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-md flex items-center justify-center active:scale-90 transition-transform">
            <Heart className={`w-5 h-5 ${saved ? 'fill-error-500 text-error-500' : 'text-ink-800'}`} />
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className="relative h-72 bg-ink-100 overflow-hidden">
        <SmartImage srcs={[gallery[activeImage], ...gallery]} alt={listing.title} loading="eager" className="w-full h-full object-cover" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {gallery.map((_, i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === activeImage ? 'bg-white w-4' : 'bg-white/50'}`} />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      {gallery.length > 1 && (
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar">
          {gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                i === activeImage ? 'border-primary-500' : 'border-transparent opacity-50'
              }`}
            >
              <SmartImage srcs={[img]} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="px-4 pt-2">
        {/* Title & rating */}
        <div className="mb-4">
          {listing.rating > 0 && (
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-4 h-4 fill-accent-400 text-accent-400" />
              <span className="font-semibold text-ink-900">{Number(listing.rating).toFixed(1)}</span>
              {listing.review_count > 0 && <span className="text-sm text-ink-400">({listing.review_count} review{listing.review_count > 1 ? 's' : ''})</span>}
            </div>
          )}
          <h1 className="font-display font-bold text-xl text-ink-900 leading-tight mb-2">{listing.title}</h1>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {listing.location}</span>
            {listing.duration && <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {listing.duration}</span>}
            {listing.group_size && <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {listing.group_size}</span>}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-primary-50 mb-5">
          <div>
            <span className="text-2xl font-display font-bold text-primary-600">{headline.amount}</span>
            <span className="text-xs text-ink-500 ml-1">{headline.unit}</span>
            {listing.price_label && <p className="text-[11px] text-ink-500 mt-0.5 max-w-[190px]">{listing.price_label}</p>}
          </div>
          <button
            onClick={() => setShowBookingSheet(true)}
            className="px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold text-sm active:scale-95 transition-transform shadow-lg"
          >
            {isQuote ? 'Request quote' : 'Request booking'}
          </button>
        </div>

        {/* Description */}
        <div className="mb-5">
          <h2 className="font-display font-semibold text-base text-ink-900 mb-2">About this listing</h2>
          <p className={`text-sm text-ink-600 leading-relaxed whitespace-pre-line ${!showFullDesc ? 'line-clamp-3' : ''}`}>
            {listing.description}
          </p>
          {listing.description.length > 150 && (
            <button onClick={() => setShowFullDesc(!showFullDesc)} className="text-sm text-primary-600 font-medium mt-1">
              {showFullDesc ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Room / vehicle options */}
        {options.length > 1 && (
          <div className="mb-5">
            <h2 className="font-display font-semibold text-base text-ink-900 mb-3">
              {unit === 'per night' ? 'Room types' : isPerPerson(unit) ? 'Routes & options' : 'Options'}
            </h2>
            <div className="rounded-2xl bg-white border border-ink-100 divide-y divide-ink-100">
              {options.map((o, i) => (
                <div key={i} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-900">{o.name}</p>
                    {o.guests && o.guests > 1 && <p className="text-xs text-ink-400">Up to {o.guests} guests</p>}
                  </div>
                  <span className="text-sm font-display font-bold text-primary-600 shrink-0">{optionPrice(o)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Itinerary */}
        {(listing.itinerary?.length ?? 0) > 0 && (
          <div className="mb-5">
            <h2 className="font-display font-semibold text-base text-ink-900 mb-3">Itinerary</h2>
            <ol className="space-y-3 border-l-2 border-primary-100 ml-2 pl-4">
              {listing.itinerary!.map((stop, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[22px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary-500" />
                  <p className="text-sm font-semibold text-ink-900">
                    {stop.title}
                    {stop.time && <span className="ml-2 text-xs font-normal text-ink-400">{stop.time}</span>}
                  </p>
                  <p className="text-xs text-ink-500 leading-relaxed">{stop.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Highlights */}
        {(listing.highlights?.length ?? 0) > 0 && (
          <div className="mb-5">
            <h2 className="font-display font-semibold text-base text-ink-900 mb-3">Highlights</h2>
            <div className="space-y-2.5">
              {listing.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary-600" />
                  </div>
                  <span className="text-sm text-ink-700">{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Included / Excluded */}
        <div className="grid grid-cols-1 gap-3 mb-5">
          {(listing.included?.length ?? 0) > 0 && (
            <div className="p-4 rounded-2xl bg-white border border-ink-100">
              <h3 className="font-display font-semibold text-sm text-ink-900 mb-3">What's included</h3>
              <div className="space-y-2">
                {listing.included.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-ink-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {(listing.excludes?.length ?? 0) > 0 && (
            <div className="p-4 rounded-2xl bg-white border border-ink-100">
              <h3 className="font-display font-semibold text-sm text-ink-900 mb-3">Not included</h3>
              <div className="space-y-2">
                {listing.excludes.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-error-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-ink-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="mb-5">
          <h2 className="font-display font-semibold text-base text-ink-900 mb-3">
            Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-ink-400 text-center py-4">No reviews on this listing yet.</p>
          ) : (
            <div className="space-y-4">
              {(showAllReviews ? reviews : reviews.slice(0, 2)).map((review) => (
                <div key={review.id} className="pb-4 border-b border-ink-100 last:border-0">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-sm shrink-0">
                      {review.author_name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-medium text-sm text-ink-900">{review.author_name}</span>
                        {review.author_location && <span className="text-[10px] text-ink-400">{review.author_location}</span>}
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                      <p className="text-sm text-ink-600 mt-1.5 leading-relaxed">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
              {reviews.length > 2 && (
                <button onClick={() => setShowAllReviews(!showAllReviews)} className="w-full py-2.5 rounded-xl bg-ink-100 text-sm font-medium text-ink-700">
                  {showAllReviews ? 'Show less' : `See all ${reviews.length} reviews`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pb-6">
        <div className="p-4 rounded-2xl bg-secondary-50 border border-secondary-100">
          <h3 className="font-display font-semibold text-sm text-ink-900 mb-1">Questions? Talk to our team</h3>
          <p className="text-xs text-ink-500 mb-3">We reply fast on WhatsApp and Telegram.</p>
          <ContactLinks message={`Hello TOS Travel, I'm interested in: ${listing.title}`} />
        </div>
      </div>

      {/* Booking bottom sheet */}
      {showBookingSheet && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          <div className="absolute inset-0 bg-ink-900/50 backdrop-blur-sm" onClick={() => setShowBookingSheet(false)} />
          <div className="relative bg-white rounded-t-3xl max-h-[85dvh] overflow-y-auto animate-slide-up safe-bottom">
            <div className="sticky top-0 bg-white px-4 pt-2 pb-2 border-b border-ink-100 z-10">
              <div className="w-9 h-1 rounded-full bg-ink-200 mx-auto mb-2" />
              <div className="flex items-center justify-between">
                <h2 className="font-display font-semibold text-lg text-ink-900">{isQuote ? 'Request a quote' : 'Request this booking'}</h2>
                <button onClick={() => setShowBookingSheet(false)} className="w-8 h-8 rounded-full bg-ink-100 flex items-center justify-center">
                  <X className="w-4 h-4 text-ink-600" />
                </button>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-base font-display font-bold text-primary-600">{headline.amount}</span>
                <span className="text-xs text-ink-400">{headline.unit}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-3">
              {options.length > 1 && (
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">
                    {unit === 'per night' ? 'Room type' : isPerPerson(unit) ? 'Route' : 'Option'}
                  </label>
                  <select value={optionIdx} onChange={(e) => setOptionIdx(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm bg-white">
                    {options.map((o, i) => <option key={i} value={i}>{o.name} — {optionPrice(o)}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Full name</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Email</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Phone</label>
                <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm" placeholder="+855 12 345 678" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">{dateLabel}</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                  <input type="date" required min={today} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm" />
                </div>
              </div>
              {dated && (
                <div>
                  <label className="block text-sm font-medium text-ink-700 mb-1.5">{endLabel}</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                    <input type="date" required min={form.date || today} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm" />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Guests</label>
                <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-ink-200">
                  <button type="button" onClick={() => setForm({ ...form, guests: Math.max(1, guests - 1) })}
                    className="w-9 h-9 rounded-lg bg-ink-100 active:scale-90 transition-transform flex items-center justify-center">
                    <Minus className="w-4 h-4 text-ink-600" />
                  </button>
                  <span className="font-semibold text-ink-900">{guests}</span>
                  <button type="button" onClick={() => setForm({ ...form, guests: Math.min(guestCap, guests + 1) })}
                    className="w-9 h-9 rounded-lg bg-ink-100 active:scale-90 transition-transform flex items-center justify-center">
                    <Plus className="w-4 h-4 text-ink-600" />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-700 mb-1.5">Special requests (optional)</label>
                <textarea value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })} rows={2}
                  className="w-full px-3 py-2.5 rounded-xl border border-ink-200 focus:outline-none focus:ring-2 focus:ring-primary-400 text-sm resize-none" placeholder="Hotel name for pickup, flight number, dietary needs…" />
              </div>

              <div className="pt-3 border-t border-ink-100 space-y-1">
                {isQuote ? (
                  <p className="text-sm text-ink-600">This one is priced on request. We'll send you a quote — no payment needed now.</p>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-sm text-ink-500">
                      <span>{quantityLabel}</span>
                      <span>{money(total)}</span>
                    </div>
                    <div className="flex items-center justify-between font-display font-bold text-lg text-ink-900 pt-1">
                      <span>Estimated total</span>
                      <span>{money(total)}</span>
                    </div>
                  </>
                )}
              </div>

              {error && <div className="p-3 rounded-xl bg-error-50 text-error-600 text-sm">{error}</div>}

              <button type="submit" disabled={submitting}
                className="w-full py-3 rounded-xl bg-primary-500 text-white font-semibold shadow-lg active:scale-95 transition-transform disabled:opacity-60 flex items-center justify-center gap-2">
                {submitting ? (<><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>) : (<><CheckCircle2 className="w-5 h-5" /> Request booking</>)}
              </button>
              <p className="text-xs text-ink-400 text-center">No payment today. TOS confirms availability and the final price before you pay.</p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
