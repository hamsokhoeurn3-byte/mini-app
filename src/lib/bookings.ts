import { supabase } from '@/lib/supabase';
import type { Booking } from '@/types';

// Bookings are private: each device remembers only the IDs of its own bookings
// and reads them through the get_my_bookings() database function.
const KEY = 'tos-travel-my-bookings';

export function getMyBookingIds(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function addMyBookingId(id: string) {
  try {
    const ids = getMyBookingIds();
    if (!ids.includes(id)) localStorage.setItem(KEY, JSON.stringify([id, ...ids]));
  } catch {
    /* storage blocked: booking still saved on the server */
  }
}

export async function fetchMyBookings(): Promise<Booking[]> {
  const ids = getMyBookingIds();
  if (ids.length === 0) return [];
  const { data, error } = await supabase.rpc('get_my_bookings', { ids });
  if (error) {
    console.error('Could not load bookings', error);
    return [];
  }
  return (data ?? []) as Booking[];
}

export function newBookingId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  // Fallback for very old browsers / non-secure contexts (RFC 4122 v4 shape)
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}
