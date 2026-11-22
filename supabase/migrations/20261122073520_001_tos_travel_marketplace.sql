/*
# TOS Travel Marketplace — Initial Schema & Seed Data

## Overview
Creates the core database tables for the TOS Travel Agency marketplace — a Cambodia-focused
travel platform connecting travelers with tours, accommodations, transport, and local experiences.

## New Tables
1. `categories` — Listing categories (Tours, Accommodation, Transport, Experiences)
   - id (uuid, PK)
   - name (text, unique)
   - slug (text, unique)
   - icon (text — Lucide icon name)
   - description (text)

2. `listings` — Travel listings (tours, hotels, transport, experiences)
   - id (uuid, PK)
   - category_id (uuid, FK → categories)
   - title (text)
   - slug (text, unique)
   - description (text)
   - short_description (text)
   - price (numeric, per person or per night in USD)
   - price_unit (text — e.g. "per person", "per night", "per day")
   - location (text — city/area in Cambodia)
   - latitude (numeric, nullable)
   - longitude (numeric, nullable)
   - duration (text — e.g. "Full day", "3 days")
   - group_size (text — e.g. "Max 12 people")
   - rating (numeric, average rating 0-5)
   - review_count (int)
   - featured (boolean — show on homepage)
   - image_url (text — main image)
   - gallery (text[] — additional image URLs)
   - highlights (text[] — key selling points)
   - included (text[] — what's included)
   - excludes (text[] — what's not included)
   - created_at (timestamp)

3. `reviews` — User reviews on listings
   - id (uuid, PK)
   - listing_id (uuid, FK → listings, CASCADE)
   - author_name (text)
   - author_location (text — e.g. "Phnom Penh, Cambodia")
   - rating (int, 1-5)
   - comment (text)
   - created_at (timestamp)

4. `bookings` — Booking requests from travelers
   - id (uuid, PK)
   - listing_id (uuid, FK → listings)
   - traveler_name (text)
   - traveler_email (text)
   - traveler_phone (text)
   - travel_date (date)
   - number_of_guests (int)
   - special_requests (text, nullable)
   - status (text — 'pending', 'confirmed', 'completed', 'cancelled')
   - total_price (numeric)
   - created_at (timestamp)

## Security
- RLS enabled on all tables.
- All tables are intentionally public (no auth) — the marketplace is browsable by anyone.
- Grants and policies use `TO anon, authenticated` with `USING (true)` / `WITH CHECK (true)`
  because the data is shared/public. Bookings are world-writable (no sign-in required).
- `service_role` granted on all tables for potential edge function use.

## Seed Data
- 4 categories: Tours, Accommodation, Transport, Experiences
- 12 Cambodia travel listings with full details, gallery images, highlights
- 12+ reviews across listings
*/

-- ============================================================
-- CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  icon text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON categories TO anon, authenticated;
GRANT SELECT ON categories TO service_role;

DROP POLICY IF EXISTS "public_read_categories" ON categories;
CREATE POLICY "public_read_categories"
  ON categories FOR SELECT TO anon, authenticated USING (true);

-- ============================================================
-- LISTINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  short_description text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  price_unit text NOT NULL DEFAULT 'per person',
  location text NOT NULL,
  latitude numeric,
  longitude numeric,
  duration text,
  group_size text,
  rating numeric DEFAULT 0,
  review_count int DEFAULT 0,
  featured boolean DEFAULT false,
  image_url text,
  gallery text[] DEFAULT '{}',
  highlights text[] DEFAULT '{}',
  included text[] DEFAULT '{}',
  excludes text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON listings TO anon, authenticated;
GRANT SELECT ON listings TO service_role;

DROP POLICY IF EXISTS "public_read_listings" ON listings;
CREATE POLICY "public_read_listings"
  ON listings FOR SELECT TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_listings_category_id ON listings(category_id);
CREATE INDEX IF NOT EXISTS idx_listings_featured ON listings(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS idx_listings_slug ON listings(slug);

-- ============================================================
-- REVIEWS
-- ============================================================
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  author_name text NOT NULL,
  author_location text,
  rating int NOT NULL DEFAULT 5,
  comment text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON reviews TO anon, authenticated;
GRANT SELECT ON reviews TO service_role;

DROP POLICY IF EXISTS "public_read_reviews" ON reviews;
CREATE POLICY "public_read_reviews"
  ON reviews FOR SELECT TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_reviews_listing_id ON reviews(listing_id);

-- ============================================================
-- BOOKINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  traveler_name text NOT NULL,
  traveler_email text NOT NULL,
  traveler_phone text NOT NULL,
  travel_date date NOT NULL,
  number_of_guests int NOT NULL DEFAULT 1,
  special_requests text,
  status text NOT NULL DEFAULT 'pending',
  total_price numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON bookings TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON bookings TO service_role;

DROP POLICY IF EXISTS "public_read_bookings" ON bookings;
CREATE POLICY "public_read_bookings"
  ON bookings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_bookings" ON bookings;
CREATE POLICY "public_insert_bookings"
  ON bookings FOR INSERT TO anon, authenticated WITH CHECK (true);

-- ============================================================
-- SEED: CATEGORIES
-- ============================================================
INSERT INTO categories (name, slug, icon, description) VALUES
('Tours', 'tours', 'Compass', 'Guided tours and multi-day trips across Cambodia'),
('Accommodation', 'accommodation', 'BedDouble', 'Hotels, guesthouses, and boutique stays'),
('Transport', 'transport', 'Car', 'Private drivers, buses, and airport transfers'),
('Experiences', 'experiences', 'Sparkles', 'Cultural workshops, cooking classes, and local activities')
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- SEED: LISTINGS
-- ============================================================
INSERT INTO listings (category_id, title, slug, description, short_description, price, price_unit, location, latitude, longitude, duration, group_size, rating, review_count, featured, image_url, gallery, highlights, included, excludes) VALUES

-- TOURS
(
  (SELECT id FROM categories WHERE slug = 'tours'),
  'Angkor Wat Sunrise & Temple Tour',
  'angkor-wat-sunrise-temple-tour',
  'Experience the magic of Angkor Wat at sunrise, followed by a full-day guided tour of the Angkor Archaeological Park. Visit the iconic Angkor Wat, the enigmatic faces of Bayon Temple at Angkor Thom, and the tree-root-entwined ruins of Ta Prohm. Your expert local guide will share the history, mythology, and architectural secrets of the Khmer Empire.',
  'Full-day guided sunrise tour of Angkor Wat, Bayon, and Ta Prohm temples.',
  45.00, 'per person', 'Siem Reap', 13.4125, 103.8670, 'Full day (12 hours)', 'Max 12 people', 4.9, 327, true,
  'https://images.pexels.com/photos/364220/pexels-photo-364220.jpeg',
  ARRAY['https://images.pexels.com/photos/364220/pexels-photo-364220.jpeg','https://images.pexels.com/photos/2383002/pexels-photo-2383002.jpeg','https://images.pexels.com/photos/1618932/pexels-photo-1618932.jpeg','https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg'],
  ARRAY['Watch sunrise over Angkor Wat','Explore Bayon Temple faces','Walk through Ta Prohm jungle ruins','Expert English-speaking guide','Air-conditioned transport'],
  ARRAY['English-speaking guide','Air-conditioned vehicle','Temple pass (1-day)','Bottled water','Hotel pickup & drop-off'],
  ARRAY['Meals','Personal expenses','Tips']
),
(
  (SELECT id FROM categories WHERE slug = 'tours'),
  'Phnom Penh City Highlights Tour',
  'phnom-penh-city-highlights-tour',
  'Discover the heart of Cambodias capital on this half-day tour. Visit the Royal Palace and Silver Pagoda, explore the National Museum housing the worlds finest Khmer art collection, and pay respects at the Tuol Sleng Genocide Museum. End with a sunset stroll along the riverside promenade.',
  'Half-day tour of the Royal Palace, National Museum, and historical sites.',
  35.00, 'per person', 'Phnom Penh', 11.5564, 104.9282, 'Half day (5 hours)', 'Max 15 people', 4.7, 189, true,
  'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg',
  ARRAY['https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg','https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg','https://images.pexels.com/photos/1108187/pexels-photo-1108187.jpeg'],
  ARRAY['Royal Palace & Silver Pagoda','National Museum of Cambodia','Tuol Sleng Genocide Museum','Riverside sunset walk'],
  ARRAY['English-speaking guide','Air-conditioned vehicle','Entrance fees','Bottled water','Hotel pickup & drop-off'],
  ARRAY['Meals','Personal expenses','Tips']
),
(
  (SELECT id FROM categories WHERE slug = 'tours'),
  'Koh Rong Island Adventure',
  'koh-rong-island-adventure',
  'Escape to paradise on this 3-day island adventure to Koh Rong. Enjoy pristine beaches, snorkeling in crystal-clear waters, bioluminescent plankton night swimming, and jungle trekking. Stay in a beachfront bungalow and experience island life at its best.',
  '3-day island getaway with snorkeling, bioluminescent swimming, and beach bungalows.',
  189.00, 'per person', 'Koh Rong', 10.7270, 103.3010, '3 days / 2 nights', 'Max 10 people', 4.8, 94, true,
  'https://images.pexels.com/photos/1450363/pexels-photo-1450363.jpeg',
  ARRAY['https://images.pexels.com/photos/1450363/pexels-photo-1450363.jpeg','https://images.pexels.com/photos/2549018/pexels-photo-2549018.jpeg','https://images.pexels.com/photos/1450362/pexels-photo-1450362.jpeg'],
  ARRAY['Beachfront bungalow stay','Snorkeling in tropical waters','Bioluminescent plankton night swim','Jungle trek to viewpoints','Ferry round-trip included'],
  ARRAY['2 nights beachfront accommodation','Ferry round-trip','Snorkeling equipment','Daily breakfast','Local guide'],
  ARRAY['Lunch & dinner','Drinks','Travel insurance','Personal expenses']
),
(
  (SELECT id FROM categories WHERE slug = 'tours'),
  'Mekong River Sunset Cruise',
  'mekong-river-sunset-cruise',
  'Relax on a scenic sunset cruise along the Mekong River. Enjoy panoramic views of Phnom Penhs skyline, watch local fishermen at work, and see the confluence of the Mekong, Bassac, and Tonle Sap rivers. Includes complimentary drinks and snacks.',
  '2-hour evening cruise with drinks along the Mekong River at sunset.',
  25.00, 'per person', 'Phnom Penh', 11.5564, 104.9282, '2 hours', 'Max 30 people', 4.6, 156, false,
  'https://images.pexels.com/photos/159652/photos-photo-159652.jpeg',
  ARRAY['https://images.pexels.com/photos/159652/photos-photo-159652.jpeg','https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg'],
  ARRAY['Panoramic river views','Sunset over the Mekong','Complimentary drinks & snacks','View of Phnom Penh skyline'],
  ARRAY['2-hour cruise','Welcome drink','Light snacks','English-speaking crew'],
  ARRAY['Hotel transfer','Additional drinks','Personal expenses']
),

-- ACCOMMODATION
(
  (SELECT id FROM categories WHERE slug = 'accommodation'),
  'Boutique Riverside Hotel Siem Reap',
  'boutique-riverside-hotel-siem-reap',
  'A charming boutique hotel along the Siem Reap River, just minutes from Pub Street and the Old Market. Featuring 24 uniquely designed rooms with traditional Khmer decor, a rooftop pool, spa services, and an on-site restaurant serving authentic Cambodian cuisine.',
  'Boutique hotel near Pub Street with rooftop pool, spa, and Khmer cuisine.',
  65.00, 'per night', 'Siem Reap', 13.3630, 103.8560, 'N/A', '2 guests per room', 4.8, 241, true,
  'https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg',
  ARRAY['https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg','https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg','https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg'],
  ARRAY['Riverside location near Pub Street','Rooftop infinity pool','Traditional Khmer spa','On-site restaurant','Free tuk-tuk to temples'],
  ARRAY['Free WiFi','Daily breakfast','Rooftop pool access','Airport pickup','Welcome drink'],
  ARRAY['Spa treatments','Temple tours','Minibar','Laundry']
),
(
  (SELECT id FROM categories WHERE slug = 'accommodation'),
  'Ocean View Resort Koh Rong',
  'ocean-view-resort-koh-rong',
  'Wake up to the sound of waves in this beachfront resort on Koh Rong Island. 18 luxury villas with private balconies overlooking the Gulf of Thailand. Features an infinity pool, beach restaurant, bar, and water sports center. Perfect for romantic getaways and family vacations.',
  'Beachfront luxury villas with infinity pool on Koh Rong Island.',
  120.00, 'per night', 'Koh Rong', 10.7270, 103.3010, 'N/A', '4 guests per villa', 4.7, 87, true,
  'https://images.pexels.com/photos/2869368/pexels-photo-2869368.jpeg',
  ARRAY['https://images.pexels.com/photos/2869368/pexels-photo-2869368.jpeg','https://images.pexels.com/photos/2549018/pexels-photo-2549018.jpeg','https://images.pexels.com/photos/1450363/pexels-photo-1450363.jpeg'],
  ARRAY['Private beach access','Ocean-view villas','Infinity pool','Water sports center','Beachfront restaurant & bar'],
  ARRAY['Free WiFi','Daily breakfast','Pool access','Beach towels','Ferry booking assistance'],
  ARRAY['Water sports rentals','Spa services','Minibar','Airport transfer']
),
(
  (SELECT id FROM categories WHERE slug = 'accommodation'),
  'City Center Boutique Hotel Phnom Penh',
  'city-center-boutique-hotel-phnom-penh',
  'Modern boutique hotel in the heart of Phnom Penh, walking distance from the Royal Palace, National Museum, and Riverside. 32 contemporary rooms with city views, a fitness center, restaurant, and rooftop bar. Ideal for business and leisure travelers.',
  'Modern hotel in central Phnom Penh near the Royal Palace and Riverside.',
  55.00, 'per night', 'Phnom Penh', 11.5564, 104.9282, 'N/A', '2 guests per room', 4.5, 172, false,
  'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
  ARRAY['https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg','https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg'],
  ARRAY['Central city location','Walking distance to attractions','Rooftop bar with city views','Fitness center','Contemporary design'],
  ARRAY['Free WiFi','Daily breakfast','Fitness center access','Rooftop bar access','24-hour front desk'],
  ARRAY['Minibar','Laundry','Business center services','Airport transfer']
),

-- TRANSPORT
(
  (SELECT id FROM categories WHERE slug = 'transport'),
  'Private Airport Transfer Siem Reap',
  'private-airport-transfer-siem-reap',
  'Start your trip stress-free with a private airport transfer between Siem Reap International Airport and your hotel. Professional, English-speaking drivers in comfortable, air-conditioned vehicles. Available 24/7 with flight tracking for delays.',
  'Door-to-door private transfer between Siem Reap Airport and your hotel.',
  15.00, 'per vehicle', 'Siem Reap', 13.4125, 103.8670, '45 minutes', 'Up to 4 passengers', 4.8, 312, true,
  'https://images.pexels.com/photos/1598441/pexels-photo-1598441.jpeg',
  ARRAY['https://images.pexels.com/photos/1598441/pexels-photo-1598441.jpeg'],
  ARRAY['24/7 availability','Flight delay tracking','English-speaking driver','Air-conditioned vehicle','Meet & greet at airport'],
  ARRAY['Private vehicle','English-speaking driver','Bottled water','Fuel & tolls','Flight tracking'],
  ARRAY['Additional stops','Child seat ($3)','Tips']
),
(
  (SELECT id FROM categories WHERE slug = 'transport'),
  'Private Driver — Angkor Temple Circuit',
  'private-driver-angkor-temple-circuit',
  'Hire a private driver for a full day to explore the Angkor temple complex at your own pace. Choose between the Small Circuit or Grand Circuit. Your driver knows the best photo spots, timing, and routes to avoid crowds.',
  'Full-day private driver for Angkor temples with flexible itinerary.',
  35.00, 'per day', 'Siem Reap', 13.4125, 103.8670, 'Full day (10 hours)', 'Up to 4 passengers', 4.9, 205, true,
  'https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg',
  ARRAY['https://images.pexels.com/photos/3771115/pexels-photo-3771115.jpeg'],
  ARRAY['Flexible custom itinerary','Local driver with temple knowledge','Avoid-the-crowds routing','Air-conditioned comfort','Photo stop recommendations'],
  ARRAY['Private air-conditioned vehicle','English-speaking driver','Bottled water','Fuel & tolls','Hotel pickup & drop-off'],
  ARRAY['Temple pass','Meals','Guide (add-on $25)','Tips']
),
(
  (SELECT id FROM categories WHERE slug = 'transport'),
  'Intercity Bus — Phnom Penh to Siem Reap',
  'intercity-bus-phnom-penh-to-siem-reap',
  'Comfortable express bus service between Phnom Penh and Siem Reap. Modern buses with reclining seats, air conditioning, onboard WiFi, and complimentary snacks. Journey takes approximately 6 hours with one rest stop.',
  'Express bus between Phnom Penh and Siem Reap with WiFi and reclining seats.',
  12.00, 'per person', 'Phnom Penh to Siem Reap', 12.5657, 104.9910, '6 hours', 'N/A', 4.3, 88, false,
  'https://images.pexels.com/photos/1336075/pexels-photo-1336075.jpeg',
  ARRAY['https://images.pexels.com/photos/1336075/pexels-photo-1336075.jpeg'],
  ARRAY['Reclining seats','Free onboard WiFi','Air conditioning','Complimentary snacks','Daily departures'],
  ARRAY['Bus ticket','Complimentary snack & water','WiFi onboard','Air conditioning'],
  ARRAY['Hotel transfer to bus station','Meals at rest stop','Personal expenses']
),

-- EXPERIENCES
(
  (SELECT id FROM categories WHERE slug = 'experiences'),
  'Khmer Cooking Class in Siem Reap',
  'khmer-cooking-class-siem-reap',
  'Learn to cook authentic Cambodian dishes in a traditional village setting. Visit a local market to buy ingredients, then learn to prepare Fish Amok, Beef Lok Lak, and a traditional dessert. Enjoy your creations in a beautiful garden setting.',
  'Hands-on Khmer cooking class with market visit and garden dining.',
  30.00, 'per person', 'Siem Reap', 13.3630, 103.8560, '4 hours', 'Max 12 people', 4.9, 143, true,
  'https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg',
  ARRAY['https://images.pexels.com/photos/2664216/pexels-photo-2664216.jpeg','https://images.pexels.com/photos/2092058/pexels-photo-2092058.jpeg'],
  ARRAY['Local market tour','Hands-on cooking instruction','3 authentic Khmer dishes','Garden dining experience','Recipe booklet to take home'],
  ARRAY['All ingredients','Cooking equipment','Apron & recipe booklet','Bottled water','Hotel pickup & drop-off'],
  ARRAY['Additional drinks','Personal expenses']
),
(
  (SELECT id FROM categories WHERE slug = 'experiences'),
  'Traditional Apsara Dance Show & Dinner',
  'apsara-dance-show-dinner',
  'Experience the elegance of Cambodian classical dance with a traditional Apsara performance while enjoying a sumptuous Khmer dinner buffet. The show features elaborately costumed dancers performing stories from Hindu and Buddhist mythology.',
  'Cultural dinner show with traditional Apsara dance performance and Khmer buffet.',
  28.00, 'per person', 'Siem Reap', 13.3630, 103.8560, '2 hours', 'Unlimited', 4.6, 67, false,
  'https://images.pexels.com/photos/2383002/pexels-photo-2383002.jpeg',
  ARRAY['https://images.pexels.com/photos/2383002/pexels-photo-2383002.jpeg','https://images.pexels.com/photos/1618932/pexels-photo-1618932.jpeg'],
  ARRAY['Traditional Apsara dance performance','Khmer dinner buffet','Cultural storytelling','Elaborate costumes','Live traditional music'],
  ARRAY['Dinner buffet','Apsara dance show','Welcome drink','Cultural performance program'],
  ARRAY['Additional drinks','Hotel transfer','Personal expenses']
)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- SEED: REVIEWS
-- ============================================================
INSERT INTO reviews (listing_id, author_name, author_location, rating, comment) VALUES
((SELECT id FROM listings WHERE slug = 'angkor-wat-sunrise-temple-tour'), 'Sarah Mitchell', 'Sydney, Australia', 5, 'Absolutely breathtaking experience. Our guide was incredibly knowledgeable and the sunrise over Angkor Wat was unforgettable. Worth every penny.'),
((SELECT id FROM listings WHERE slug = 'angkor-wat-sunrise-temple-tour'), 'Jean-Pierre Dubois', 'Paris, France', 5, 'A must-do when visiting Cambodia. The temples are magnificent and the guide made the history come alive. Ta Prohm was my favorite.'),
((SELECT id FROM listings WHERE slug = 'angkor-wat-sunrise-temple-tour'), 'Mei Lin', 'Singapore', 5, 'Long day but completely worth it. The guide knew the best photo spots and helped us avoid the crowds. Highly recommend.'),
((SELECT id FROM listings WHERE slug = 'phnom-penh-city-highlights-tour'), 'David Chen', 'Toronto, Canada', 4, 'Great overview of Phnom Penh. The Royal Palace is stunning. The genocide museum was sobering but important to see.'),
((SELECT id FROM listings WHERE slug = 'phnom-penh-city-highlights-tour'), 'Emma Williams', 'London, UK', 5, 'Our guide was excellent and very knowledgeable. Perfect way to get oriented in the city on our first day.'),
((SELECT id FROM listings WHERE slug = 'koh-rong-island-adventure'), 'Liam OBrien', 'Dublin, Ireland', 5, 'Paradise! The bioluminescent plankton swimming was magical. Beachfront bungalows were simple but perfect. Unforgettable 3 days.'),
((SELECT id FROM listings WHERE slug = 'koh-rong-island-adventure'), 'Yuki Tanaka', 'Tokyo, Japan', 4, 'Beautiful island but be prepared for basic accommodation. The snorkeling and jungle trek were amazing. Worth the trip.'),
((SELECT id FROM listings WHERE slug = 'mekong-river-sunset-cruise'), 'Anna Schmidt', 'Berlin, Germany', 4, 'Relaxing way to spend an evening. Sunset views were beautiful and drinks were good. A nice break from temple touring.'),
((SELECT id FROM listings WHERE slug = 'boutique-riverside-hotel-siem-reap'), 'Robert Johnson', 'New York, USA', 5, 'Perfect location, beautiful rooms, and the rooftop pool was a lifesaver after hot days at the temples. Staff were wonderful.'),
((SELECT id FROM listings WHERE slug = 'boutique-riverside-hotel-siem-reap'), 'Maria Garcia', 'Madrid, Spain', 5, 'Lovely boutique hotel with great character. Walking distance to everything. The Khmer restaurant downstairs is excellent.'),
((SELECT id FROM listings WHERE slug = 'private-airport-transfer-siem-reap'), 'Thomas Wright', 'Melbourne, Australia', 5, 'Smooth, professional, on time. Driver was waiting with a sign at arrivals. Great start to our Cambodia trip.'),
((SELECT id FROM listings WHERE slug = 'private-driver-angkor-temple-circuit'), 'Sophie Martin', 'Montreal, Canada', 5, 'Having a private driver made all the difference. He knew exactly when to visit each temple to avoid crowds. Brilliant service.'),
((SELECT id FROM listings WHERE slug = 'khmer-cooking-class-siem-reap'), 'Olivia Brown', 'Auckland, New Zealand', 5, 'One of the best experiences of our trip. The market visit was fascinating and cooking Fish Amok was so much fun. Delicious food!'),
((SELECT id FROM listings WHERE slug = 'khmer-cooking-class-siem-reap'), 'Daniel Lee', 'Seoul, South Korea', 5, 'Fantastic class. The instructor was patient and fun. Got to take home recipes. Made Fish Amok again when we got home!');
