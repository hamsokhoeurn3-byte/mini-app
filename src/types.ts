export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}

export interface Listing {
  id: string;
  category_id: string;
  title: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  price_unit: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  duration: string | null;
  group_size: string | null;
  rating: number;
  review_count: number;
  featured: boolean;
  image_url: string | null;
  gallery: string[];
  highlights: string[];
  included: string[];
  excludes: string[];
  active?: boolean;
  options?: ListingOption[];
  itinerary?: ItineraryStop[];
  price_label?: string | null;
  category?: Category;
}

export interface ListingOption {
  name: string;
  price: number;
  max_price?: number;
  guests?: number;
}

export interface ItineraryStop {
  title: string;
  detail: string;
  time?: string | null;
}

export interface Review {
  id: string;
  listing_id: string;
  author_name: string;
  author_location: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Booking {
  id: string;
  listing_id: string | null;
  listing_title?: string | null;
  traveler_name: string;
  traveler_email: string;
  traveler_phone: string;
  travel_date: string;
  number_of_guests: number;
  special_requests: string | null;
  status: string;
  total_price: number;
  option_name?: string | null;
  end_date?: string | null;
  created_at: string;
}

export type Tab = 'home' | 'explore' | 'saved' | 'trips' | 'info';

export type Page =
  | { page: 'home' }
  | { page: 'browse'; categorySlug?: string; search?: string }
  | { page: 'listing'; slug: string }
  | { page: 'confirmation'; bookingId: string }
  | { page: 'saved' }
  | { page: 'trips' }
  | { page: 'info' };
