-- Keep booking requests even when a listing is served from the local catalog
-- and has no corresponding listings row in Supabase.
ALTER TABLE bookings ALTER COLUMN listing_id DROP NOT NULL;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS listing_title text;
