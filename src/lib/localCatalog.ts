import type { Category, Listing } from '@/types';

export const LOCAL_CATEGORIES: Category[] = [
  {
    "id": "accommodation",
    "name": "Accommodation",
    "slug": "accommodation",
    "icon": "BedDouble",
    "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
  },
  {
    "id": "experiences",
    "name": "Experiences",
    "slug": "experiences",
    "icon": "Sparkles",
    "description": "Vespa and bicycle adventures through temples and countryside"
  },
  {
    "id": "tours",
    "name": "Tours",
    "slug": "tours",
    "icon": "Compass",
    "description": "Small-group and private tours of Angkor and beyond"
  },
  {
    "id": "transport",
    "name": "Transport",
    "slug": "transport",
    "icon": "Car",
    "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
  }
];

export const LOCAL_LISTINGS: Listing[] = [
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Sunrise Tour",
    "slug": "angkor-sunrise-tour",
    "description": "Scheduled shared tour with hotel pickup around 4:20 AM. Watch sunrise at Angkor Wat, stop for breakfast at Srah Srong at your own cost, then visit Bayon and Ta Prohm before returning around 12:30 PM. The Angkor temple pass is not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "Share an early Angkor sunrise, then visit Bayon and Ta Prohm with a small group.",
    "price": 15,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "8 hours",
    "group_size": "Up to 12 guests",
    "rating": 0,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "https://images.pexels.com/photos/15890568/pexels-photo-15890568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/15890568/pexels-photo-15890568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Starts around 4:20 AM",
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Sunrise at Angkor Wat",
      "Breakfast stop at Srah Srong (meal not included)",
      "Bayon and Ta Prohm",
      "Shared transport, English-speaking guide, drinking water, and cold towels",
      "Angkor temple pass not included"
    ],
    "included": [
      "Transportation: Shared air-conditioned minivan with hotel pickup and drop-off."
    ],
    "excludes": [
      "Angkor temple pass",
      "Breakfast at Srah Srong"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup",
        "detail": "Meet the guide and join the shared vehicle for the drive to Angkor Archaeological Park.",
        "time": "4:20 AM"
      },
      {
        "title": "Angkor Wat",
        "detail": "Watch dawn over the reflecting pools, then explore the galleries, courtyards, and central sanctuary.",
        "time": "Sunrise"
      },
      {
        "title": "Breakfast at Srah Srong",
        "detail": "Pause near the reservoir for breakfast at your own cost before continuing to Angkor Thom.",
        "time": "Morning"
      },
      {
        "title": "Bayon Temple",
        "detail": "Walk among the stone towers and carved faces at the center of Angkor Thom.",
        "time": null
      },
      {
        "title": "Ta Prohm and return",
        "detail": "Explore the tree-covered temple before the shared ride returns guests to their hotels.",
        "time": "Around 12:30 PM"
      }
    ],
    "id": "local-angkor-sunrise-tour",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Explore Angkor Tour",
    "slug": "explore-angkor",
    "description": "Join other travelers for a full day among Angkor’s best-known temples: Bayon, Ta Prohm, and Angkor Wat. Hotel pickup and drop-off, shared transport, an English-speaking guide, drinking water, and cold towels are included. The temple pass and meals are not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "Visit Bayon, Ta Prohm, and Angkor Wat on a scheduled full-day shared tour.",
    "price": 20,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "https://images.pexels.com/photos/1089302/pexels-photo-1089302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/1089302/pexels-photo-1089302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Bayon Temple",
      "Ta Prohm Temple",
      "Angkor Wat",
      "Shared transport and English-speaking guide",
      "Temple pass and meals not included"
    ],
    "included": [
      "Transportation: Shared air-conditioned minivan with hotel pickup and drop-off."
    ],
    "excludes": [
      "Angkor temple pass",
      "Lunch",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Angkor Thom and Bayon",
        "detail": "Enter the ancient walled city and visit Bayon’s carved face towers and nearby royal terraces.",
        "time": "Morning"
      },
      {
        "title": "Ta Prohm",
        "detail": "Explore the jungle temple’s galleries and stonework intertwined with large tree roots.",
        "time": "Late morning"
      },
      {
        "title": "Lunch break",
        "detail": "Take a break at a local restaurant near the temples; lunch is at your own cost.",
        "time": "Midday"
      },
      {
        "title": "Angkor Wat",
        "detail": "Visit the temple galleries, bas-reliefs, and central towers with the guide.",
        "time": "Afternoon"
      },
      {
        "title": "Phnom Bakheng sunset",
        "detail": "Finish at the hilltop temple viewpoint when access and the daily visitor limit allow.",
        "time": "Late afternoon"
      }
    ],
    "id": "local-explore-angkor",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Koh Ker & Beng Mealea",
    "slug": "koh-ker-beng-mealea",
    "description": "Spend a full day traveling with other visitors to Koh Ker and Beng Mealea. Hotel pickup and drop-off, shared transport, an English-speaking guide, drinking water, and cold towels are included; temple passes and meals are not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "Explore Koh Ker and jungle-covered Beng Mealea with a shared group.",
    "price": 50,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "https://images.pexels.com/photos/15928763/pexels-photo-15928763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/15928763/pexels-photo-15928763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Koh Ker temple complex",
      "Beng Mealea jungle temple",
      "Shared transport and English-speaking guide",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Shared air-conditioned minivan for the remote temple transfers, with hotel pickup and drop-off."
    ],
    "excludes": [
      "Koh Ker and Beng Mealea entry tickets",
      "Lunch",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Drive to Beng Mealea",
        "detail": "Travel out of Siem Reap to the remote temple site, then explore its collapsed galleries and jungle-covered stone blocks.",
        "time": "Morning"
      },
      {
        "title": "Countryside lunch break",
        "detail": "Pause for lunch at your own cost before continuing north.",
        "time": "Midday"
      },
      {
        "title": "Koh Ker temple complex",
        "detail": "Visit the former Khmer capital, including Prasat Thom’s stepped pyramid and selected surrounding shrines.",
        "time": "Afternoon"
      },
      {
        "title": "Return to Siem Reap",
        "detail": "Ride back to town after the temple visits.",
        "time": null
      }
    ],
    "id": "local-koh-ker-beng-mealea",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Floating Village Tour",
    "slug": "kompong-phluk-floating-villages",
    "description": "Travel from Siem Reap to Kampong Phluk, explore the stilt-house village, and take a boat on Tonle Sap. The half-day shared tour includes hotel pickup and drop-off, shared transport, the village boat ticket, an English-speaking guide, drinking water, and cold towels. Meals are not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "Travel to Kampong Phluk and cruise Tonle Sap on a scheduled shared tour.",
    "price": 24,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Half day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/32978026/pexels-photo-32978026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/32978026/pexels-photo-32978026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Siem Reap–Kampong Phluk transport",
      "Kampong Phluk village visit",
      "Shared boat ticket included",
      "English-speaking guide, drinking water, and cold towels",
      "Meals not included"
    ],
    "included": [
      "Kampong Phluk village boat ticket",
      "Transportation: Shared minivan transfer to Kampong Phluk with hotel pickup and drop-off."
    ],
    "excludes": [
      "Meals",
      "Optional small boat in the flooded forest",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Drive to Kampong Phluk",
        "detail": "Travel from Siem Reap through the countryside to the Tonle Sap lakeside community.",
        "time": null
      },
      {
        "title": "Village and pagoda",
        "detail": "See the local pagoda and learn how daily life changes with the lake’s seasonal water levels.",
        "time": null
      },
      {
        "title": "Stilt-house community",
        "detail": "Explore Kampong Phluk’s elevated homes and community areas with the guide.",
        "time": null
      },
      {
        "title": "Boat ride and flooded forest",
        "detail": "Take the included village boat trip across the water and past the flooded forest. Small add-on boats may cost extra.",
        "time": null
      },
      {
        "title": "Return to Siem Reap",
        "detail": "Drive back to town after the village visit.",
        "time": null
      }
    ],
    "id": "local-kompong-phluk-floating-villages",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Banteay Srei Backcountry",
    "slug": "banteay-srei-backcountry",
    "description": "Join a scheduled full-day group tour to Banteay Srei and nearby countryside temples. Hotel pickup and drop-off, shared transport, an English-speaking guide, drinking water, and cold towels are included. The temple pass and meals are not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "Visit Banteay Srei and countryside temples on a full-day shared trip.",
    "price": 20,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/4300967/pexels-photo-4300967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/4300967/pexels-photo-4300967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Banteay Srei temple",
      "Countryside temples and villages",
      "Shared transport and English-speaking guide",
      "Drinking water and cold towels",
      "Temple pass and meals not included"
    ],
    "included": [
      "Transportation: Shared air-conditioned minivan with hotel pickup and drop-off."
    ],
    "excludes": [
      "Angkor temple pass",
      "Lunch",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup",
        "detail": "Join the shared group for the morning drive beyond Siem Reap.",
        "time": "7:40–8:10 AM"
      },
      {
        "title": "Pre Rup",
        "detail": "Walk through the brick and laterite temple complex and take in the surrounding countryside.",
        "time": "Morning"
      },
      {
        "title": "Banteay Srei",
        "detail": "See the pink sandstone carvings and detailed lintels at this tenth-century temple.",
        "time": "Late morning"
      },
      {
        "title": "Lunch break",
        "detail": "Stop for lunch at your own cost.",
        "time": "Midday"
      },
      {
        "title": "East Mebon, Ta Som, Neak Pean and Preah Khan",
        "detail": "Continue through the eastern temples, including Ta Som’s tree-framed gate and the large complex of Preah Khan, before returning around 4 PM.",
        "time": "Afternoon"
      }
    ],
    "id": "local-banteay-srei-backcountry",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Kulen Waterfall Tour",
    "slug": "kulen-waterfall",
    "description": "Travel with a scheduled group to Phnom Kulen to visit the waterfall and River of 1000 Lingas. Hotel pickup and drop-off, shared transport, an English-speaking guide, drinking water, and cold towels are included. Park entry and meals are not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "See Phnom Kulen’s waterfall and River of 1000 Lingas on a shared day tour.",
    "price": 28,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/19143429/pexels-photo-19143429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/19143429/pexels-photo-19143429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Phnom Kulen waterfall",
      "River of 1000 Lingas",
      "Shared transport and English-speaking guide",
      "Drinking water and cold towels",
      "Park entry and meals not included"
    ],
    "included": [
      "Transportation: Shared minivan transfer to Phnom Kulen with hotel pickup and drop-off."
    ],
    "excludes": [
      "Phnom Kulen park entry; confirm current ticket and meal inclusions",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup and mountain drive",
        "detail": "Meet the group and travel to Phnom Kulen National Park.",
        "time": "7:40–8:10 AM"
      },
      {
        "title": "River of 1000 Lingas",
        "detail": "Walk along the riverbed carvings and view the sacred watercourse.",
        "time": "Morning"
      },
      {
        "title": "Wat Preah Ang Thom",
        "detail": "Visit the pagoda and reclining Buddha carved into the sandstone plateau.",
        "time": "Late morning"
      },
      {
        "title": "Kulen waterfall",
        "detail": "Spend time at the waterfall and take a meal break. Park entry and meal arrangements can vary; confirm current inclusions before booking.",
        "time": "Afternoon"
      },
      {
        "title": "Return to Siem Reap",
        "detail": "Ride back to your hotel after the mountain visit.",
        "time": "Around 5 PM"
      }
    ],
    "id": "local-kulen-waterfall",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Preah Vihear & Koh Ker",
    "slug": "preah-vihear-koh-ker",
    "description": "Visit Preah Vihear and Koh Ker on a scheduled full-day shared tour. The published group maximum is not specified, so confirm capacity when booking. Hotel pickup and drop-off, shared transport, an English-speaking guide, drinking water, and cold towels are included; temple passes and meals are not included.\n\nGood to know: Scheduled shared departure. Confirm available seats when booking. Temple passes and meals are not included unless stated.",
    "short_description": "Take a full-day shared journey to Preah Vihear and Koh Ker.",
    "price": 100,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/19142378/pexels-photo-19142378.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/19142378/pexels-photo-19142378.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Preah Vihear temple",
      "Koh Ker temple complex",
      "Shared transport and English-speaking guide",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Shared minivan for the long-distance route; mountain access vehicle details are confirmed when booking."
    ],
    "excludes": [
      "Temple and park entry tickets",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Drive to Preah Vihear",
        "detail": "Travel north from Siem Reap to the Dangrek escarpment; this is a long-distance day trip.",
        "time": "Early morning"
      },
      {
        "title": "Preah Vihear sanctuary",
        "detail": "Explore the mountain sanctuary’s successive temple enclosures and cliff-edge viewpoints with your guide.",
        "time": "Late morning"
      },
      {
        "title": "Lunch break",
        "detail": "Pause for lunch at your own cost during the drive between sites.",
        "time": "Midday"
      },
      {
        "title": "Koh Ker",
        "detail": "Visit the remote former capital and its distinctive stepped pyramid before the return journey.",
        "time": "Afternoon"
      },
      {
        "title": "Return to Siem Reap",
        "detail": "Arrive back after the full-day trip; exact timing depends on road conditions.",
        "time": "Evening"
      }
    ],
    "id": "local-preah-vihear-koh-ker",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Private EV Airport Transfer",
    "slug": "airport-transfer",
    "description": "Leave the shared shuttle and taxi line behind. Meet your private electric car at Siem Reap Angkor International Airport and travel directly to your Siem Reap hotel in cool, quiet comfort. Your booking includes one vehicle, one fixed price, a private driver, and no stops for other passengers.",
    "short_description": "Private airport transfer for 1 to 3 guests. One vehicle, one fixed price, no stops for other passengers.",
    "price": 25,
    "price_unit": "per car",
    "price_label": null,
    "location": "Siem Reap Airport",
    "duration": "Approx. 45 minutes",
    "group_size": "1–3 guests",
    "rating": 0,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "https://images.pexels.com/photos/39015366/pexels-photo-39015366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/39015366/pexels-photo-39015366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Private new electric vehicle",
      "Fixed price per car, 1-3 guests",
      "Direct to your hotel, no stops",
      "Flight tracking for delays",
      "Meet-and-greet at arrivals"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-airport-transfer",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Kulen Mountain & Beng Mealea",
    "slug": "kulen-mountain-beng-mealea",
    "description": "Spend a full day with other travelers visiting Kulen Mountain and Beng Mealea. Shared transport, hotel pickup and drop-off, an English-speaking guide, drinking water, and cold towels are included. Park and temple passes and meals are not included.",
    "short_description": "Join a scheduled shared tour to Kulen Mountain and Beng Mealea.",
    "price": 30,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/19143429/pexels-photo-19143429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/19143429/pexels-photo-19143429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Kulen Mountain and Beng Mealea",
      "Shared transport and English-speaking guide",
      "Drinking water and cold towels",
      "Passes and meals not included"
    ],
    "included": [
      "Transportation: Shared minivan for the mountain and temple route with hotel pickup and drop-off."
    ],
    "excludes": [
      "Phnom Kulen and Beng Mealea entry tickets",
      "Lunch",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup",
        "detail": "Meet the shared group and depart for Phnom Kulen.",
        "time": "7:40–8:10 AM"
      },
      {
        "title": "Kulen plateau and River of 1000 Lingas",
        "detail": "See the mountain scenery and carved riverbed before visiting the sacred pagoda.",
        "time": "Morning"
      },
      {
        "title": "Reclining Buddha and waterfall",
        "detail": "Visit Wat Preah Ang Thom, then spend time at the waterfall with a lunch break.",
        "time": "Late morning"
      },
      {
        "title": "Beng Mealea",
        "detail": "Explore the overgrown temple galleries and collapsed stonework on the way back toward Siem Reap.",
        "time": "Afternoon"
      },
      {
        "title": "Return to Siem Reap",
        "detail": "Drop-off follows the visit to Beng Mealea.",
        "time": "Around 5–5:30 PM"
      }
    ],
    "id": "local-kulen-mountain-beng-mealea",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Kulen Mountain & Banteay Srei",
    "slug": "kulen-mountain-banteay-srei",
    "description": "Spend a full day with other travelers visiting Kulen Mountain, its waterfall, and Banteay Srei. Shared transport, hotel pickup and drop-off, an English-speaking guide, drinking water, and cold towels are included. Park and temple passes and meals are not included.",
    "short_description": "Join a scheduled shared tour to Kulen Mountain, its waterfall, and Banteay Srei.",
    "price": 30,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": "Up to 10 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/4300967/pexels-photo-4300967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/4300967/pexels-photo-4300967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide",
      "Kulen Mountain, its waterfall, and Banteay Srei",
      "Shared transport and English-speaking guide",
      "Drinking water and cold towels",
      "Passes and meals not included"
    ],
    "included": [
      "Transportation: Shared minivan for the mountain and temple route with hotel pickup and drop-off."
    ],
    "excludes": [
      "Phnom Kulen and temple entry tickets",
      "Lunch",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Drive to Phnom Kulen",
        "detail": "Leave Siem Reap for the mountain plateau and its forested landscapes.",
        "time": "Morning"
      },
      {
        "title": "River of 1000 Lingas and reclining Buddha",
        "detail": "Visit the river carvings and Wat Preah Ang Thom on the summit.",
        "time": "Morning"
      },
      {
        "title": "Kulen waterfall and lunch break",
        "detail": "Spend time at the waterfall and pause for lunch; meal and entry inclusions should be confirmed.",
        "time": "Midday"
      },
      {
        "title": "Banteay Srei",
        "detail": "Visit the pink sandstone temple and its finely carved doorways and lintels.",
        "time": "Afternoon"
      },
      {
        "title": "Return to Siem Reap",
        "detail": "Drive back to town after the two destinations.",
        "time": "Late afternoon"
      }
    ],
    "id": "local-kulen-mountain-banteay-srei",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Angkor Sunrise",
    "slug": "private-angkor-sunrise",
    "description": "A private tour for your group to Angkor Wat, Bayon, and Ta Prohm. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Listed vehicles seat 1–9 guests; confirm larger group requests directly. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Angkor Wat, Bayon, and Ta Prohm.",
    "price": 110,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "7–8 hours",
    "group_size": "Private · up to 9 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/15890568/pexels-photo-15890568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/15890568/pexels-photo-15890568.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Angkor Wat, Bayon, and Ta Prohm",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private vehicle selected at booking: SUV, Sienna, minivan or van; price depends on vehicle size."
    ],
    "excludes": [
      "Angkor temple pass",
      "Breakfast",
      "Gratuities"
    ],
    "options": [
      {
        "name": "SUV",
        "price": 110,
        "guests": 2
      },
      {
        "name": "Sienna",
        "price": 115,
        "guests": 4
      },
      {
        "name": "Minivan",
        "price": 125,
        "guests": 6
      },
      {
        "name": "Van",
        "price": 130,
        "guests": 9
      }
    ],
    "itinerary": [
      {
        "title": "Private hotel pickup",
        "detail": "Your vehicle and guide meet your group at the hotel for the early temple drive.",
        "time": "Before sunrise"
      },
      {
        "title": "Angkor Wat",
        "detail": "Watch sunrise near the reflecting pools, then explore the galleries and temple grounds.",
        "time": "Sunrise"
      },
      {
        "title": "Bayon",
        "detail": "Walk among the face towers and bas-reliefs at the heart of Angkor Thom.",
        "time": "Morning"
      },
      {
        "title": "Ta Prohm",
        "detail": "Explore the atmospheric temple where tree roots grow across its stone galleries.",
        "time": "Late morning"
      },
      {
        "title": "Return to your hotel",
        "detail": "Your private vehicle returns your group to Siem Reap.",
        "time": null
      }
    ],
    "id": "local-private-angkor-sunrise",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Angkor Temple with Sunset",
    "slug": "private-angkor-temple-sunset",
    "description": "A private tour for your group to Bayon, Ta Prohm, Angkor Wat, and Phnom Bakheng. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Up to 12 guests; confirm vehicle availability when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Bayon, Ta Prohm, Angkor Wat, and Phnom Bakheng.",
    "price": 90,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "10 hours",
    "group_size": "Up to 12 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/1089302/pexels-photo-1089302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/1089302/pexels-photo-1089302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Bayon, Ta Prohm, Angkor Wat, and Phnom Bakheng",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; exact vehicle size is confirmed when booking."
    ],
    "excludes": [
      "Angkor temple pass",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Bayon and Angkor Thom",
        "detail": "Explore Bayon’s carved towers and the monumental gates and terraces of the ancient city.",
        "time": "Morning"
      },
      {
        "title": "Ta Prohm",
        "detail": "Walk through the tree-covered temple and its stone corridors.",
        "time": "Late morning"
      },
      {
        "title": "Angkor Wat",
        "detail": "Visit the galleries and central sanctuary at Cambodia’s best-known temple.",
        "time": "Afternoon"
      },
      {
        "title": "Phnom Bakheng",
        "detail": "Finish at the sunset viewpoint, subject to daily visitor limits and access conditions.",
        "time": "Sunset"
      },
      {
        "title": "Private hotel drop-off",
        "detail": "Return to your hotel after the temple circuit.",
        "time": null
      }
    ],
    "id": "local-private-angkor-temple-sunset",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Angkor Sunset",
    "slug": "private-angkor-sunset",
    "description": "A private tour for your group to Ta Prohm, Bayon, and Angkor Wat. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Maximum group size is not specified. Confirm vehicle capacity when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Ta Prohm, Bayon, and Angkor Wat.",
    "price": 90,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "7 hours",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/1089302/pexels-photo-1089302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/1089302/pexels-photo-1089302.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Ta Prohm, Bayon, and Angkor Wat",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; exact vehicle size is confirmed when booking."
    ],
    "excludes": [
      "Angkor temple pass",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Ta Prohm",
        "detail": "Start at the atmospheric jungle temple and explore its galleries and root-covered stonework.",
        "time": "Afternoon"
      },
      {
        "title": "Bayon",
        "detail": "Visit the face towers and carved scenes at the center of Angkor Thom.",
        "time": "Late afternoon"
      },
      {
        "title": "Angkor Wat",
        "detail": "Explore the temple grounds and galleries before the day ends.",
        "time": "Before closing"
      },
      {
        "title": "Private hotel drop-off",
        "detail": "Your vehicle returns your group to the hotel.",
        "time": "Evening"
      }
    ],
    "id": "local-private-angkor-sunset",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Bakong & Floating Village",
    "slug": "private-bakong-floating-village",
    "description": "A private tour for your group to Bakong, Rolous temples, and Kampong Phluk. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Maximum group size is not specified. Confirm vehicle capacity when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Bakong, Rolous temples, and Kampong Phluk.",
    "price": 55,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/32978026/pexels-photo-32978026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/32978026/pexels-photo-32978026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Bakong, Rolous temples, and Kampong Phluk",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; confirm whether the village boat ticket is included."
    ],
    "excludes": [
      "Temple passes",
      "Village boat ticket unless confirmed",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Rolous group",
        "detail": "Drive to the early Khmer capital area and visit Bakong and nearby Rolous temples.",
        "time": "Morning"
      },
      {
        "title": "Countryside lunch break",
        "detail": "Pause for lunch at your own cost before continuing to the lake community.",
        "time": "Midday"
      },
      {
        "title": "Kampong Phluk",
        "detail": "Visit the stilt-house village and learn about life around Tonle Sap.",
        "time": "Afternoon"
      },
      {
        "title": "Village boat ride",
        "detail": "Add a boat trip through the village and waterways; ticket costs should be confirmed when booking.",
        "time": "Afternoon"
      },
      {
        "title": "Private return to Siem Reap",
        "detail": "Travel back to your hotel in your private vehicle.",
        "time": null
      }
    ],
    "id": "local-private-bakong-floating-village",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Banteay Srei & Kulen",
    "slug": "private-banteay-srei-kulen",
    "description": "A private tour for your group to Banteay Srei and Kulen Mountain. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Maximum group size is not specified. Confirm vehicle capacity when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Banteay Srei and Kulen Mountain.",
    "price": 70,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/4300967/pexels-photo-4300967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/4300967/pexels-photo-4300967.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Banteay Srei and Kulen Mountain",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; exact vehicle size is confirmed when booking."
    ],
    "excludes": [
      "Temple and park entry tickets",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Banteay Srei",
        "detail": "Explore the pink sandstone temple, famed for its detailed carvings and lintels.",
        "time": "Morning"
      },
      {
        "title": "Drive into Phnom Kulen",
        "detail": "Continue into the national park and its forested plateau.",
        "time": "Midday"
      },
      {
        "title": "River of 1000 Lingas",
        "detail": "Walk by the carved riverbed and learn about its historic religious use.",
        "time": "Afternoon"
      },
      {
        "title": "Wat Preah Ang Thom and waterfall",
        "detail": "Visit the reclining Buddha and spend time at the waterfall; entry and meal costs should be confirmed.",
        "time": "Afternoon"
      },
      {
        "title": "Private hotel drop-off",
        "detail": "Return to Siem Reap in your private vehicle.",
        "time": null
      }
    ],
    "id": "local-private-banteay-srei-kulen",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Beng Mealea & Floating Village",
    "slug": "private-beng-mealea-floating-village",
    "description": "A private tour for your group to Beng Mealea and Kampong Phluk. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Maximum group size is not specified. Confirm vehicle capacity when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Beng Mealea and Kampong Phluk.",
    "price": 75,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/15928763/pexels-photo-15928763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/15928763/pexels-photo-15928763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Beng Mealea and Kampong Phluk",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; village boat ticket is not included unless confirmed."
    ],
    "excludes": [
      "Temple pass",
      "Village boat ticket unless confirmed",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Beng Mealea",
        "detail": "Explore the remote temple’s collapsed galleries and jungle-covered stone blocks.",
        "time": "Morning"
      },
      {
        "title": "Transfer and lunch break",
        "detail": "Drive toward Tonle Sap and pause for lunch at your own cost.",
        "time": "Midday"
      },
      {
        "title": "Kampong Phluk",
        "detail": "Visit the stilt-house community and see how the village adapts to seasonal lake levels.",
        "time": "Afternoon"
      },
      {
        "title": "Tonle Sap boat trip",
        "detail": "A village boat ride can be arranged; its ticket is not included unless confirmed with the operator.",
        "time": "Afternoon"
      },
      {
        "title": "Private hotel drop-off",
        "detail": "Return to your hotel in Siem Reap.",
        "time": null
      }
    ],
    "id": "local-private-beng-mealea-floating-village",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Kulen & Beng Mealea",
    "slug": "private-kulen-beng-mealea",
    "description": "A private tour for your group to Kulen Mountain, waterfall, and Beng Mealea. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Maximum group size is not specified. Confirm vehicle capacity when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Kulen Mountain, waterfall, and Beng Mealea.",
    "price": 80,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/19143429/pexels-photo-19143429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/19143429/pexels-photo-19143429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Kulen Mountain, waterfall, and Beng Mealea",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; exact vehicle size is confirmed when booking."
    ],
    "excludes": [
      "Park and temple entry tickets",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Phnom Kulen",
        "detail": "Drive to the mountain plateau and visit the River of 1000 Lingas and Wat Preah Ang Thom.",
        "time": "Morning"
      },
      {
        "title": "Kulen waterfall",
        "detail": "Spend time at the falls and take a lunch break; park entry and meals should be confirmed.",
        "time": "Midday"
      },
      {
        "title": "Beng Mealea",
        "detail": "Explore the jungle temple’s fallen stone galleries and overgrown courtyards.",
        "time": "Afternoon"
      },
      {
        "title": "Private return to Siem Reap",
        "detail": "Travel back to your hotel after the two sites.",
        "time": "Late afternoon"
      }
    ],
    "id": "local-private-kulen-beng-mealea",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "tours",
    "latitude": null,
    "longitude": null,
    "title": "Private Koh Ker & Beng Mealea",
    "slug": "private-koh-ker-beng-mealea",
    "description": "A private tour for your group to Koh Ker and Beng Mealea. The listed starting price is for the group/vehicle, not per person. Hotel pickup and drop-off, private transport, an English-speaking guide on guided tours, drinking water, and cold towels are included. Temple passes and meals are not included. Floating-village boat tickets are not included unless purchased through the operator.\n\nGood to know: Maximum group size is not specified. Confirm vehicle capacity when booking. Confirm pickup details and exclusions when booking.",
    "short_description": "Book a private vehicle and guide for your own group to Koh Ker and Beng Mealea.",
    "price": 115,
    "price_unit": "per group",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/15928763/pexels-photo-15928763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    "gallery": [
      "https://images.pexels.com/photos/15928763/pexels-photo-15928763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking guide on guided tours",
      "Koh Ker and Beng Mealea",
      "Private vehicle and hotel pickup/drop-off",
      "Drinking water and cold towels",
      "Temple passes and meals not included"
    ],
    "included": [
      "Transportation: Private car or van for your party; exact vehicle size is confirmed when booking."
    ],
    "excludes": [
      "Temple entry tickets",
      "Meals",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Beng Mealea",
        "detail": "Walk through the remote temple’s collapsed galleries and jungle-covered ruins.",
        "time": "Morning"
      },
      {
        "title": "Countryside lunch break",
        "detail": "Stop for lunch at your own cost on the route north.",
        "time": "Midday"
      },
      {
        "title": "Koh Ker",
        "detail": "Visit Prasat Thom’s stepped pyramid and selected temples from the former Khmer capital.",
        "time": "Afternoon"
      },
      {
        "title": "Private return to Siem Reap",
        "detail": "Ride back to your hotel after the remote temple visits.",
        "time": "Late afternoon"
      }
    ],
    "id": "local-private-koh-ker-beng-mealea",
    "category": {
      "id": "tours",
      "name": "Tours",
      "slug": "tours",
      "icon": "Compass",
      "description": "Small-group and private tours of Angkor and beyond"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Grand Circuit by Vespa",
    "slug": "vespa-angkor-grand-circuit",
    "description": "The quieter outer temples of Angkor, reached along forest roads and narrow park lanes. Ride pillion behind a local Vespa driver, with a licensed English-speaking guide accompanying your private party. Choose a Vespa or vintage Jeep at the same listed price. Hotel pickup and drop-off in Siem Reap are included.\n\nGood to know: Start between 7 and 9 AM; private tour. Vespa passengers ride pillion behind a local driver; no self-driving. A vintage Jeep is available at the same listed price. Angkor Pass and gratuities are not included.",
    "short_description": "Preah Khan, Neak Pean, Krol Ko, Ta Som, East Mebon, Srah Srang and Ta Ney",
    "price": 95,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "About 8 hours",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://adventurescambodia.com/wp-content/uploads/2024/01/vespa-tour-angkor-face-tower-gate-jungle-path-1024x576.jpg",
    "gallery": [
      "https://adventurescambodia.com/wp-content/uploads/2024/01/vespa-tour-angkor-face-tower-gate-jungle-path-1024x576.jpg"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "Licensed English-speaking guide",
      "Preah Khan, Neak Pean, Krol Ko, Ta Som, East Mebon, Srah Srang and Ta Ney",
      "Private Vespa with local driver or vintage Jeep",
      "Khmer-house lunch included",
      "Angkor Pass not included"
    ],
    "included": [
      "Photos taken by your guide",
      "Transportation: Classic Vespa with a dedicated local driver, one per guest; vintage Jeep is an alternative."
    ],
    "excludes": [
      "Angkor Pass",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup and Grand Circuit",
        "detail": "Meet your guide and Vespa driver, then ride into the quieter outer loop of Angkor Archaeological Park.",
        "time": "7–9 AM"
      },
      {
        "title": "Preah Khan and Neak Pean",
        "detail": "Explore the forest-wrapped monastery at Preah Khan, then visit Neak Pean, the small island sanctuary set within a large reservoir.",
        "time": "Morning"
      },
      {
        "title": "Krol Ko, Ta Som and East Mebon",
        "detail": "Continue to smaller, less-crowded temples, including Ta Som’s tree-framed east gate and East Mebon’s stone elephants.",
        "time": "Late morning"
      },
      {
        "title": "Srah Srang and Khmer-house lunch",
        "detail": "Pause by the royal bathing pool for the included sit-down Khmer lunch in a local house.",
        "time": "Lunch"
      },
      {
        "title": "Handicraft village and Ta Ney",
        "detail": "See local craftwork, then visit quiet forest temple Ta Ney before returning to your hotel around 3–4 PM.",
        "time": "Afternoon"
      }
    ],
    "id": "local-vespa-angkor-grand-circuit",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Wat Sunrise by Vespa",
    "slug": "vespa-angkor-wat-sunrise",
    "description": "Ride through the quiet pre-dawn lanes, watch sunrise at Angkor Wat, then continue to Bayon and Ta Prohm. Ride pillion behind a local Vespa driver, with a licensed English-speaking guide accompanying your private party. Choose a Vespa or vintage Jeep at the same listed price. Hotel pickup and drop-off in Siem Reap are included.\n\nGood to know: Fixed 4:45 AM hotel pickup; private tour. Vespa passengers ride pillion behind a local driver; no self-driving. A vintage Jeep is available at the same listed price. Angkor Pass and gratuities are not included.",
    "short_description": "Angkor Wat at sunrise, South Gate, Bayon, the royal terraces, Death Gate and Ta Prohm",
    "price": 110,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "About 7 hours 15 minutes",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://adventurescambodia.com/wp-content/uploads/2026/04/akim-ly-angkor-wat-naga-sunrise-1024x576.jpg",
    "gallery": [
      "https://adventurescambodia.com/wp-content/uploads/2026/04/akim-ly-angkor-wat-naga-sunrise-1024x576.jpg"
    ],
    "highlights": [
      "Starts around 4:45 AM",
      "Hotel pickup and drop-off",
      "Licensed English-speaking guide",
      "Angkor Wat at sunrise, South Gate, Bayon, the royal terraces, Death Gate and Ta Prohm",
      "Private Vespa with local driver or vintage Jeep",
      "Breakfast included",
      "Angkor Pass not included"
    ],
    "included": [
      "Photos taken by your guide",
      "Transportation: Classic Vespa with a dedicated local driver, one per guest; vintage Jeep is an alternative."
    ],
    "excludes": [
      "Angkor Pass",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup",
        "detail": "Your private Vespa driver and guide collect you for the pre-dawn ride to Angkor Wat.",
        "time": "4:45 AM"
      },
      {
        "title": "Sunrise at Angkor Wat",
        "detail": "Enter before the main tour buses and watch sunrise from a quieter spot chosen by your guide.",
        "time": "Around 5:15 AM"
      },
      {
        "title": "Explore Angkor Wat",
        "detail": "Walk the galleries and bas-reliefs and visit the central sanctuary when it is open.",
        "time": "6–7 AM"
      },
      {
        "title": "Angkor Thom and breakfast",
        "detail": "Ride through the South Gate, visit Bayon and the royal terraces, then stop for the included breakfast at a pagoda or Khmer house.",
        "time": "Around 8 AM"
      },
      {
        "title": "Death Gate and Ta Prohm",
        "detail": "Continue through the quieter Death Gate to Ta Prohm, then return to your hotel around noon.",
        "time": "10–noon"
      }
    ],
    "id": "local-vespa-angkor-wat-sunrise",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Wat Small Circuit by Vespa",
    "slug": "vespa-angkor-small-circuit",
    "description": "See Angkor Wat, Bayon and Ta Prohm with a private guide and driver, using quieter lanes around the main temple circuit. Ride pillion behind a local Vespa driver, with a licensed English-speaking guide accompanying your private party. Choose a Vespa or vintage Jeep at the same listed price. Hotel pickup and drop-off in Siem Reap are included.\n\nGood to know: Choose a start between 7 and 9 AM; private tour. Vespa passengers ride pillion behind a local driver; no self-driving. A vintage Jeep is available at the same listed price. Angkor Pass and gratuities are not included.",
    "short_description": "Angkor Wat, South Gate, Bayon, Terrace of the Elephants, Death Gate, handicraft village and Ta Prohm",
    "price": 95,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "About 7 hours",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://adventurescambodia.com/wp-content/uploads/2023/11/akim-vespa-adventures-cambodiaour-angkor-wat-tour-2-711x533-1.jpeg",
    "gallery": [
      "https://adventurescambodia.com/wp-content/uploads/2023/11/akim-vespa-adventures-cambodiaour-angkor-wat-tour-2-711x533-1.jpeg"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "Licensed English-speaking guide",
      "Angkor Wat, South Gate, Bayon, Terrace of the Elephants, Death Gate, handicraft village and Ta Prohm",
      "Private Vespa with local driver or vintage Jeep",
      "Khmer-house lunch included",
      "Angkor Pass not included"
    ],
    "included": [
      "Photos taken by your guide",
      "Transportation: Classic Vespa with a dedicated local driver, one per guest; vintage Jeep is an alternative."
    ],
    "excludes": [
      "Angkor Pass",
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup and Angkor Wat",
        "detail": "Start at your chosen time and explore Angkor Wat with your private guide.",
        "time": "7–9 AM"
      },
      {
        "title": "South Gate and Bayon",
        "detail": "Ride through Angkor Thom’s South Gate to Bayon and its many carved stone faces.",
        "time": "Mid-morning"
      },
      {
        "title": "Royal terraces and Death Gate",
        "detail": "Walk the Terrace of the Elephants, then exit through the quieter Death Gate and stop at a local handicraft village.",
        "time": "Late morning"
      },
      {
        "title": "Khmer-house lunch",
        "detail": "Take a shaded lunch break at a traditional wooden house inside the park.",
        "time": "Around 1 PM"
      },
      {
        "title": "Ta Prohm and return",
        "detail": "Finish at the tree-covered Ta Prohm temple and return to your hotel around 2:30 PM.",
        "time": "Afternoon"
      }
    ],
    "id": "local-vespa-angkor-small-circuit",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Siem Reap Countryside by Vespa",
    "slug": "vespa-siem-reap-countryside",
    "description": "A half-day private ride through rice fields, village lanes, local food stops and traditional crafts west of town. Ride pillion behind a local Vespa driver, with a licensed English-speaking guide accompanying your private party. Choose a Vespa or vintage Jeep at the same listed price. Hotel pickup and drop-off in Siem Reap are included.\n\nGood to know: Morning start 7–9 AM or afternoon 1–2:30 PM; private tour. Vespa passengers ride pillion behind a local driver; no self-driving. A vintage Jeep is available at the same listed price. Angkor Pass and gratuities are not included.",
    "short_description": "Palm sugar, a working village market, water-hyacinth weaving, local cakes, West Baray and rice-field lanes",
    "price": 89,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "4 hours",
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://adventurescambodia.com/wp-content/uploads/2023/12/akim-vespa-adventures-cambodia-countryside.webp",
    "gallery": [
      "https://adventurescambodia.com/wp-content/uploads/2023/12/akim-vespa-adventures-cambodia-countryside.webp"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "Licensed English-speaking guide",
      "Palm sugar, a working village market, water-hyacinth weaving, local cakes, West Baray and rice-field lanes",
      "Private Vespa with local driver or vintage Jeep",
      "Local snacks and tastings included",
      "Angkor Pass not included"
    ],
    "included": [
      "Local snacks and tastings",
      "Photos taken by your guide",
      "Transportation: Classic Vespa with a dedicated local driver, one per guest; vintage Jeep is an alternative."
    ],
    "excludes": [
      "Gratuities"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Ride west from Siem Reap",
        "detail": "Follow village lanes and rice-field tracks with your private driver and guide. Stops can change with the season and what local families are doing that day.",
        "time": "Morning or afternoon"
      },
      {
        "title": "Palm sugar and village market",
        "detail": "See how palm sap is collected and visit a working village market with local produce and food.",
        "time": null
      },
      {
        "title": "Weaving, cakes and countryside life",
        "detail": "Meet local weavers, sample village cakes, and see fishermen and water buffalo around West Baray.",
        "time": null
      },
      {
        "title": "Rice fields and local crafts",
        "detail": "Depending on the day, continue by ox-cart lanes, see rice-noodle making, palm-leaf weaving or rice-wine production, then ride back to town.",
        "time": null
      }
    ],
    "id": "local-vespa-siem-reap-countryside",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Sunrise Bike Tour",
    "slug": "elephant-angkor-sunrise-bike",
    "description": "A guided full-day Angkor ride on mountain bikes and quiet park trails. Start before dawn for Angkor Wat sunrise, enjoy a picnic breakfast, visit Bayon and Ta Prohm, and stop for a Khmer lunch. E-bike option is available; confirm its price when booking.\n\nGood to know: Easy ride; group size 1–8. Pickup is listed at 4:45 AM; exact pickup details are confirmed after booking. E-bike option is available; ask the operator to confirm the added fare.",
    "short_description": "Watch sunrise at Angkor Wat, then cycle quiet park trails to Bayon and Ta Prohm.",
    "price": 85,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "About 9 hours",
    "group_size": "Up to 8 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://elephantbiketours.com/wp-content/uploads/2025/05/Angkor-Wat-sunrise-view-from-norther-pond.jpg",
    "gallery": [
      "https://elephantbiketours.com/wp-content/uploads/2025/05/Angkor-Wat-sunrise-view-from-norther-pond.jpg"
    ],
    "highlights": [
      "Starts around 4:45 AM",
      "Hotel pickup and drop-off",
      "English-speaking cycling guide",
      "Angkor Wat sunrise",
      "Bayon and Ta Prohm",
      "Quiet cycling trails in Angkor Park",
      "Picnic breakfast and local Khmer lunch",
      "Mountain bike and helmet included",
      "Angkor Pass not included"
    ],
    "included": [
      "Quality mountain bike and helmet",
      "English-speaking cycling guide",
      "Transportation: Mountain bike for the route, hotel pickup and drop-off, plus a support vehicle with professional driver."
    ],
    "excludes": [
      "Angkor Pass (listed at $37 per person)",
      "Travel insurance",
      "Personal expenses"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup and bike ride to Angkor Wat",
        "detail": "Meet the guide and ride from Siem Reap toward Angkor before dawn.",
        "time": "4:45 AM"
      },
      {
        "title": "Angkor Wat and picnic breakfast",
        "detail": "Watch sunrise at the temple, explore its grounds with the guide, and enjoy the included picnic breakfast.",
        "time": "Sunrise"
      },
      {
        "title": "Angkor Thom and Bayon",
        "detail": "Cycle along quieter park paths, visit the South Gate, then explore Bayon and its carved faces.",
        "time": "Morning"
      },
      {
        "title": "Khmer lunch",
        "detail": "Pause for the included local lunch before continuing the ride through the park.",
        "time": "Midday"
      },
      {
        "title": "Ta Prohm and return",
        "detail": "Visit the tree-covered Ta Prohm temple and finish the cycling route before returning to your hotel.",
        "time": "Afternoon"
      }
    ],
    "id": "local-elephant-angkor-sunrise-bike",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Siem Reap Countryside and Village Bike Tour",
    "slug": "elephant-siem-reap-countryside-bike",
    "description": "A four-hour guided mountain-bike trip through Siem Reap’s countryside, vegetable farms, rice fields, market and monastery. Meet local people, learn about farming, and taste local snacks along the way. Easy terrain; recommended for ages five and up.\n\nGood to know: Easy ride of about 20–25 km; recommended age 5+. Hotel pickup is by local tuk-tuk. Confirm the pickup time and location when booking.",
    "short_description": "Cycle farm roads and village lanes, meet local families, and see everyday countryside life.",
    "price": 35,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "4 hours",
    "group_size": "Up to 15 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://elephantbiketours.com/wp-content/uploads/2025/05/Great-ride-on-the-countryside-of-Siem-Reap.jpg",
    "gallery": [
      "https://elephantbiketours.com/wp-content/uploads/2025/05/Great-ride-on-the-countryside-of-Siem-Reap.jpg"
    ],
    "highlights": [
      "Starts around 7:45 AM",
      "Hotel pickup and drop-off",
      "English-speaking cycling guide",
      "Village and rice-field backroads",
      "Vegetable farms and local market",
      "Buddhist monastery and lotus farm",
      "Local snacks and farming activities",
      "Mountain bike, helmet, guide and tuk-tuk pickup included"
    ],
    "included": [
      "Quality mountain bike and helmet",
      "English-speaking cycling guide",
      "Community donations",
      "Transportation: Tuk-tuk pickup to the bike shop; countryside route and return to the shop are by mountain bike."
    ],
    "excludes": [
      "Travel insurance",
      "Personal expenses"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Tuk-tuk pickup and bike fitting",
        "detail": "Ride from your hotel to the bike shop, meet the guide, and get fitted to your mountain bike.",
        "time": "7:45 AM"
      },
      {
        "title": "Vegetable farms and village roads",
        "detail": "Begin cycling through the city edge and countryside, visit local farms, and learn about seasonal produce and farming.",
        "time": "8:00 AM"
      },
      {
        "title": "Local market and village life",
        "detail": "Explore a working market and learn how fresh ingredients are bought and used in Khmer cooking.",
        "time": "9:15 AM"
      },
      {
        "title": "Buddhist monastery",
        "detail": "Visit a local monastery, see its murals and Buddha images, and hear about everyday spiritual life.",
        "time": "10:30 AM"
      },
      {
        "title": "Lotus farm and return",
        "detail": "Stop at a lotus farm, then cycle back to the shop to finish the half-day tour.",
        "time": "11:15 AM–noon"
      }
    ],
    "id": "local-elephant-siem-reap-countryside-bike",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Siem Reap Twilight Bike Tour",
    "slug": "elephant-siem-reap-twilight-bike",
    "description": "A four-hour afternoon cycling tour through farms, village roads and rice fields south of Siem Reap. Visit local markets and farms, see a monastery and finish at a lotus farm with a sunset drink. Snacks, water, bike, helmet and guide are included.\n\nGood to know: Easy ride of about 20–25 km; group size 1–15. The tour runs in the afternoon and includes hotel pickup to the start point; confirm exact departure time when booking.",
    "short_description": "Ride countryside lanes at sunset, meet local vendors, and enjoy a drink by the lotus fields.",
    "price": 39,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "4 hours",
    "group_size": "Up to 15 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://elephantbiketours.com/wp-content/uploads/2025/05/sunset-ride-at-the-countryside.jpg",
    "gallery": [
      "https://elephantbiketours.com/wp-content/uploads/2025/05/sunset-ride-at-the-countryside.jpg"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking cycling guide",
      "Afternoon countryside bike ride",
      "Local market and farm visits",
      "Monastery and village culture",
      "Lotus-farm sunset stop with local drink",
      "Mountain bike, helmet, snacks and water included"
    ],
    "included": [
      "Quality mountain bike and helmet",
      "English-speaking cycling guide",
      "Community donations",
      "Transportation: Hotel pickup to the starting point; countryside route and return to the shop are by mountain bike."
    ],
    "excludes": [
      "Travel insurance",
      "Personal expenses"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Pickup and ride south",
        "detail": "Meet the guide and ride from the shop along quiet roads toward the southern countryside.",
        "time": "Afternoon"
      },
      {
        "title": "Markets, farms and local life",
        "detail": "Visit an afternoon market and local farms, and learn about the work and daily routines of village families.",
        "time": null
      },
      {
        "title": "Monastery and village roads",
        "detail": "Cycle through rural lanes and visit a Buddhist monastery to learn about local beliefs and community life.",
        "time": null
      },
      {
        "title": "Lotus farm and local drink",
        "detail": "Finish at a lotus farm overlooking the rice fields, enjoy an included drink and snacks, then return to Siem Reap.",
        "time": "Sunset"
      }
    ],
    "id": "local-elephant-siem-reap-twilight-bike",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Temples and History Bike Tour",
    "slug": "elephant-angkor-temples-bike",
    "description": "A full-day guided ride through Angkor’s major temples and quiet park trails. Visit Angkor Wat, Angkor Thom’s South Gate and Bayon, stop for local Khmer lunch, then continue by bike to Ta Prohm. E-mountain bike pedal assist is available at a separately listed price.\n\nGood to know: Easy ride of about 40–45 km; group size 1–12. Daily departure is listed at 7:30 AM. E-mountain bike pedal assist is available for an additional published price; confirm when booking.",
    "short_description": "Cycle quiet Angkor trails between Angkor Wat, Bayon and Ta Prohm with a local guide.",
    "price": 49,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "About 9 hours",
    "group_size": "Up to 12 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://elephantbiketours.com/wp-content/uploads/2025/05/Cycling-on-the-single-trails-in-the-Angkor-park.jpg",
    "gallery": [
      "https://elephantbiketours.com/wp-content/uploads/2025/05/Cycling-on-the-single-trails-in-the-Angkor-park.jpg"
    ],
    "highlights": [
      "Starts around 7:30 AM",
      "Hotel pickup and drop-off",
      "English-speaking cycling guide",
      "Angkor Wat, Angkor Thom and Bayon",
      "Ta Prohm jungle temple",
      "Over 80% of the route on park backroads and trails",
      "Local Khmer lunch included",
      "E-mountain bike option available",
      "Angkor entrance ticket not included"
    ],
    "included": [
      "Quality mountain bike and helmet",
      "English-speaking cycling guide",
      "Transportation: Tuk-tuk pickup to the bike shop; Angkor route is by mountain bike, with no on-route vehicle support listed."
    ],
    "excludes": [
      "Angkor Pass (listed at $37 per person)",
      "Travel insurance",
      "Personal expenses"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Tuk-tuk pickup and bike fitting",
        "detail": "Transfer to the bike shop, meet your cycling guide, and prepare for the day’s ride.",
        "time": "7:30 AM"
      },
      {
        "title": "Ride to Angkor Wat",
        "detail": "Cycle on park backroads to Angkor Wat, then walk through the temple and learn its history and architecture.",
        "time": "Morning"
      },
      {
        "title": "South Gate and Bayon",
        "detail": "Continue to Angkor Thom’s South Gate and Bayon, known for its carved towers and faces.",
        "time": "Late morning"
      },
      {
        "title": "Local Khmer lunch",
        "detail": "Take a lunch break at a local restaurant; the meal is included.",
        "time": "Midday"
      },
      {
        "title": "Ta Prohm and return",
        "detail": "Ride scenic single-track through the park to Ta Prohm, then cycle back toward the hotel.",
        "time": "Afternoon"
      }
    ],
    "id": "local-elephant-angkor-temples-bike",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "experiences",
    "latitude": null,
    "longitude": null,
    "title": "Countryside Bike and Floating Village Boat Tour",
    "slug": "elephant-countryside-bike-boat",
    "description": "A full-day bike, boat and countryside experience. Ride village roads and flat trails, visit a local market and monastery, enjoy a hosted lunch with a local family, then travel by boat to the floating community on Tonle Sap. A support vehicle accompanies the boat portion.\n\nGood to know: Easy full-day trip; group size 1–12. The operator lists a tuk-tuk pickup, support vehicle for the lake portion, boat and community entry. Confirm pickup time and dietary needs when booking.",
    "short_description": "Cycle village backroads, share lunch with a local family, and take a boat to the floating community.",
    "price": 45,
    "price_unit": "per person",
    "price_label": null,
    "location": "Siem Reap",
    "duration": "Full day (about 9 hours)",
    "group_size": "Up to 12 guests",
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://www.pelago.com/img/products/KH-Cambodia/floating-village-bike-boat-inclusive-lunch-boat-ticket/6c450e58-5f15-42dd-a4f7-94d5109d0c0b_floating-village-bike-boat-inclusive-lunch-boat-ticket.jpg",
    "gallery": [
      "https://www.pelago.com/img/products/KH-Cambodia/floating-village-bike-boat-inclusive-lunch-boat-ticket/6c450e58-5f15-42dd-a4f7-94d5109d0c0b_floating-village-bike-boat-inclusive-lunch-boat-ticket.jpg"
    ],
    "highlights": [
      "Hotel pickup and drop-off",
      "English-speaking cycling guide",
      "Cycling through countryside villages and rice fields",
      "Local market and monastery",
      "Hosted Khmer lunch with a local family",
      "Boat ride to the Tonle Sap floating community",
      "Support vehicle, bike and helmet included"
    ],
    "included": [
      "Quality mountain bike and helmet",
      "English-speaking cycling guide",
      "Boat trip and floating-community entry",
      "Community donations",
      "Transportation: Tuk-tuk pickup, mountain bike for village roads, support air-conditioned vehicle for the lake transfer, and boat to the floating community."
    ],
    "excludes": [
      "Travel insurance",
      "Personal expenses"
    ],
    "options": [],
    "itinerary": [
      {
        "title": "Hotel pickup and bike fitting",
        "detail": "Transfer by local tuk-tuk to the bike shop, meet the guide, and get fitted to your bike.",
        "time": "Morning"
      },
      {
        "title": "Village roads and local market",
        "detail": "Cycle through countryside trails and visit a lively market to see the foods and produce used in local homes.",
        "time": "Morning"
      },
      {
        "title": "Monastery and local community",
        "detail": "Visit a Buddhist monastery and learn about local traditions and daily village life.",
        "time": "Late morning"
      },
      {
        "title": "Hosted lunch with a local family",
        "detail": "Enjoy an included Khmer meal prepared by a local family; dietary requests can be shared when booking.",
        "time": "Midday"
      },
      {
        "title": "Boat to the floating community",
        "detail": "Continue by support vehicle to the lake, then take the included boat trip to the floating community on Tonle Sap.",
        "time": "Afternoon"
      }
    ],
    "id": "local-elephant-countryside-bike-boat",
    "category": {
      "id": "experiences",
      "name": "Experiences",
      "slug": "experiences",
      "icon": "Sparkles",
      "description": "Vespa and bicycle adventures through temples and countryside"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Golden Temple Residence",
    "slug": "golden-temple-residence",
    "description": "The most prestigious cultural residence in Siem Reap, blending timeless Cambodian heritage with contemporary sophistication. Meticulously designed suites, five-star personalized service, and a serene sanctuary minutes from Angkor Wat.",
    "short_description": "Cultural Residence in Wat Bo, Siem Reap.",
    "price": 150,
    "price_unit": "per night",
    "price_label": null,
    "location": "Wat Bo, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.9,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "/hotels/golden-temple-residence/main.webp",
    "gallery": [
      "/hotels/golden-temple-residence/main.webp",
      "/hotels/golden-temple-residence/g1.webp",
      "/hotels/golden-temple-residence/g2.webp",
      "/hotels/golden-temple-residence/g3.webp"
    ],
    "highlights": [
      "Cultural Residence",
      "Located in Wat Bo, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Deluxe Suite",
        "price": 150,
        "guests": 2
      },
      {
        "name": "Luxury King Suite",
        "price": 200,
        "guests": 2
      },
      {
        "name": "Luxury Twin Suite",
        "price": 200,
        "guests": 2
      },
      {
        "name": "Suite Pool View",
        "price": 250,
        "guests": 2
      },
      {
        "name": "Residence Suite",
        "price": 300,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-golden-temple-residence",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Viroth's Hotel",
    "slug": "viroths-hotel",
    "description": "A 50s-inspired boutique hotel in the vibrant Wat Bo area, surrounded by lush green gardens. Consistently rated among Siem Reap's very best, with elegant design, a large pool, and warm Cambodian hospitality.",
    "short_description": "50s-Inspired Boutique in Wat Bo, Siem Reap.",
    "price": 139,
    "price_unit": "per night",
    "price_label": null,
    "location": "Wat Bo, Siem Reap",
    "duration": null,
    "group_size": "Up to 3 guests per room",
    "rating": 4.9,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "/hotels/viroths-hotel/main.webp",
    "gallery": [
      "/hotels/viroths-hotel/main.webp",
      "/hotels/viroths-hotel/g1.webp",
      "/hotels/viroths-hotel/g2.webp",
      "/hotels/viroths-hotel/g3.webp"
    ],
    "highlights": [
      "50s-Inspired Boutique",
      "Located in Wat Bo, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Deluxe Double Room",
        "price": 139,
        "guests": 3
      },
      {
        "name": "Deluxe Double Pool View",
        "price": 159,
        "guests": 3
      },
      {
        "name": "Deluxe Double or Twin Room",
        "price": 139,
        "guests": 2
      },
      {
        "name": "Deluxe Double or Twin Pool View",
        "price": 159,
        "guests": 2
      },
      {
        "name": "Deluxe Triple Room",
        "price": 169,
        "guests": 3
      },
      {
        "name": "Deluxe Triple Pool View",
        "price": 189,
        "guests": 3
      },
      {
        "name": "Deluxe Terrace Room",
        "price": 215,
        "guests": 3
      },
      {
        "name": "Suite Pool View",
        "price": 275,
        "guests": 3
      }
    ],
    "itinerary": [],
    "id": "local-viroths-hotel",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Jaya House River Park",
    "slug": "jaya-house-river-park",
    "description": "Siem Reap's award-winning boutique hotel on the river, known for its sustainability initiatives and exceptional service. Features a spa, Trorkuon Khmer restaurant, tropical gardens, and organic cuisine.",
    "short_description": "Award-Winning Boutique in River Park, Siem Reap.",
    "price": 130,
    "price_unit": "per night",
    "price_label": null,
    "location": "River Park, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.9,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "/hotels/jaya-house-river-park/main.webp",
    "gallery": [
      "/hotels/jaya-house-river-park/main.webp",
      "/hotels/jaya-house-river-park/g1.webp",
      "/hotels/jaya-house-river-park/g2.webp",
      "/hotels/jaya-house-river-park/g3.webp"
    ],
    "highlights": [
      "Award-Winning Boutique",
      "Located in River Park, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Deluxe Twin",
        "price": 130,
        "guests": 2
      },
      {
        "name": "Deluxe King",
        "price": 130,
        "guests": 2
      },
      {
        "name": "Junior Suite",
        "price": 130,
        "guests": 2
      },
      {
        "name": "Junior Pool Suite",
        "price": 130,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-jaya-house-river-park",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Golden Temple Retreat",
    "slug": "golden-temple-retreat",
    "description": "An exclusive escape with 32 elegantly appointed rooms, each facing a pristine pool surrounded by verdant gardens. Enjoy Apsara Dance performances, exquisite Khmer cuisine, and personalized spa treatments.",
    "short_description": "Poolside Retreat in City Centre, Siem Reap.",
    "price": 120,
    "price_unit": "per night",
    "price_label": null,
    "location": "City Centre, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.8,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/golden-temple-retreat/main.webp",
    "gallery": [
      "/hotels/golden-temple-retreat/main.webp",
      "/hotels/golden-temple-retreat/g1.webp",
      "/hotels/golden-temple-retreat/g2.webp",
      "/hotels/golden-temple-retreat/g3.webp"
    ],
    "highlights": [
      "Poolside Retreat",
      "Located in City Centre, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Luxury Suite Pool Access",
        "price": 120,
        "guests": 2
      },
      {
        "name": "Premier Suite Pool Access",
        "price": 120,
        "guests": 2
      },
      {
        "name": "Premier Suite Pool View",
        "price": 250,
        "guests": 2
      },
      {
        "name": "Premier Suite Pool View – Twin",
        "price": 120,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-golden-temple-retreat",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Golden Temple Villa",
    "slug": "golden-temple-villa",
    "description": "A boutique luxury hotel on Sok San Road, near Siem Reap’s night market. Golden Temple Villa offers 22 well-appointed rooms, a serene swimming pool, spa, and restaurant, combining modern Khmer-inspired design with warm hospitality.",
    "short_description": "Colonial Villa in Svay Dangkum, Siem Reap.",
    "price": 80,
    "price_unit": "per night",
    "price_label": null,
    "location": "Svay Dangkum, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.7,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/golden-temple-villa/main.webp",
    "gallery": [
      "/hotels/golden-temple-villa/main.webp",
      "/hotels/golden-temple-villa/g1.webp",
      "/hotels/golden-temple-villa/g2.webp",
      "/hotels/golden-temple-villa/g3.webp"
    ],
    "highlights": [
      "Colonial Villa",
      "Located in Svay Dangkum, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Deluxe Double Garden View",
        "price": 80,
        "guests": 2
      },
      {
        "name": "Luxury Double Room",
        "price": 110,
        "guests": 2
      },
      {
        "name": "Premier Suite City View",
        "price": 120,
        "guests": 2
      },
      {
        "name": "Deluxe Twin City View",
        "price": 99,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-golden-temple-villa",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Eightfold Urban Resort",
    "slug": "eightfold-urban-resort",
    "description": "A five-star urban resort in Sala Kamreuk, Siem Reap, with contemporary rooms, a tropical pool, garden, restaurant, bar, and spa. Choose from pool-view rooms, pool-access rooms, family suites, triple rooms, and suites with a private pool.",
    "short_description": "Urban Boutique Resort in Sala Kamreuk, Siem Reap.",
    "price": 68,
    "price_unit": "per night",
    "price_label": null,
    "location": "Sala Kamreuk, Siem Reap",
    "duration": null,
    "group_size": "Up to 4 guests per room",
    "rating": 4.6,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/eightfold-urban-resort/main.webp",
    "gallery": [
      "/hotels/eightfold-urban-resort/main.webp",
      "/hotels/eightfold-urban-resort/g1.webp",
      "/hotels/eightfold-urban-resort/g2.webp"
    ],
    "highlights": [
      "Urban Boutique Resort",
      "Located in Sala Kamreuk, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Deluxe Family Suite",
        "price": 173,
        "guests": 4
      },
      {
        "name": "Deluxe Double or Twin Room with Pool View",
        "price": 68,
        "guests": 2
      },
      {
        "name": "Deluxe Triple Room",
        "price": 126,
        "guests": 3
      },
      {
        "name": "Deluxe Pool Access",
        "price": 126,
        "guests": 2
      },
      {
        "name": "Suite with Private Pool",
        "price": 150,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-eightfold-urban-resort",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Shinta Mani Angkor",
    "slug": "shintamani-angkor",
    "description": "A Bill Bensley-designed luxury retreat in Siem Reap’s Royal District, with 105 rooms and suites plus 10 private Bensley Pool Villas. Six pool villas can be combined into two-bedroom villas. Features tropical pools, Kroya restaurant, and Khmer Tonics Spa.",
    "short_description": "Bensley-Designed Luxury in Old Market, Siem Reap.",
    "price": 240,
    "price_unit": "per night",
    "price_label": null,
    "location": "Old Market, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.8,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/shintamani-angkor/main.webp",
    "gallery": [
      "/hotels/shintamani-angkor/main.webp",
      "/hotels/shintamani-angkor/g1.webp",
      "/hotels/shintamani-angkor/g2.webp",
      "/hotels/shintamani-angkor/g3.webp"
    ],
    "highlights": [
      "Bensley-Designed Luxury",
      "Located in Old Market, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Bayon Room",
        "price": 240,
        "guests": 2
      },
      {
        "name": "Angkor Superior",
        "price": 240,
        "guests": 2
      },
      {
        "name": "Angkor Deluxe",
        "price": 240,
        "guests": 2
      },
      {
        "name": "Bayon Junior Suite",
        "price": 240,
        "guests": 2
      },
      {
        "name": "Bayon Executive Suite",
        "price": 240,
        "guests": 2
      },
      {
        "name": "Bensley Pool Villa",
        "price": 240,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-shintamani-angkor",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Khmer Mansion Boutique Hotel",
    "slug": "khmer-mansion-boutique",
    "description": "A trendy boutique hotel decorated with Cambodian artwork, a 3-minute walk from Angkor Night Market. 22 rooms, two inviting pools, and a fantastic location on Sok San Road near Pub Street.",
    "short_description": "Boutique Hotel in Svay Dangkum, Siem Reap.",
    "price": 86,
    "price_unit": "per night",
    "price_label": null,
    "location": "Svay Dangkum, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.6,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/khmer-mansion-boutique/main.webp",
    "gallery": [
      "/hotels/khmer-mansion-boutique/main.webp",
      "/hotels/khmer-mansion-boutique/g1.webp",
      "/hotels/khmer-mansion-boutique/g2.webp",
      "/hotels/khmer-mansion-boutique/g3.webp"
    ],
    "highlights": [
      "Boutique Hotel",
      "Located in Svay Dangkum, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Apsara Double Poolview",
        "price": 86,
        "guests": 2
      },
      {
        "name": "Apsara Twin Poolview",
        "price": 86,
        "guests": 2
      },
      {
        "name": "Deluxe Double Room, Poolside",
        "price": 86,
        "guests": 2
      },
      {
        "name": "Suite (Mansion Suite)",
        "price": 86,
        "guests": 2
      },
      {
        "name": "Family Suite, Connecting Rooms",
        "price": 86,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-khmer-mansion-boutique",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Park Hyatt Siem Reap",
    "slug": "park-hyatt-siem-reap",
    "description": "A reimagined heritage icon in the heart of Siem Reap, with 104 rooms including 13 suites. Khmer artistry meets Art Deco design, with tranquil pools, a full-service spa, and The Living Room lounge.",
    "short_description": "5-Star Luxury in City Centre, Siem Reap.",
    "price": 230,
    "price_unit": "per night",
    "price_label": null,
    "location": "City Centre, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.8,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/park-hyatt-siem-reap/main.webp",
    "gallery": [
      "/hotels/park-hyatt-siem-reap/main.webp",
      "/hotels/park-hyatt-siem-reap/g1.webp",
      "/hotels/park-hyatt-siem-reap/g2.webp",
      "/hotels/park-hyatt-siem-reap/g3.webp"
    ],
    "highlights": [
      "5-Star Luxury",
      "Located in City Centre, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "2 Twin Beds with Garden View",
        "price": 230,
        "guests": 2
      },
      {
        "name": "1 King Bed with Garden View",
        "price": 230,
        "guests": 2
      },
      {
        "name": "1 King Bed",
        "price": 230,
        "guests": 2
      },
      {
        "name": "2 Twin Beds",
        "price": 230,
        "guests": 2
      },
      {
        "name": "1 King Bed Deluxe",
        "price": 230,
        "guests": 2
      },
      {
        "name": "Park Suite King",
        "price": 230,
        "guests": 2
      },
      {
        "name": "Park Executive Suite",
        "price": 230,
        "guests": 2
      },
      {
        "name": "Rooftop Garden Suite",
        "price": 230,
        "guests": 2
      },
      {
        "name": "Two Bedroom Pool Suite",
        "price": 230,
        "guests": 2
      },
      {
        "name": "Presidential Suite",
        "price": 230,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-park-hyatt-siem-reap",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Amansara",
    "slug": "amansara",
    "description": "A former royal guesthouse transformed into an Aman ultra-luxury retreat. 24 zen-minimalist suites of 75 sqm with private plunge pools, personal remorks, and a 24-hour on-call doctor. No TVs — pure tranquility.",
    "short_description": "Aman Ultra-Luxury in City Centre, Siem Reap.",
    "price": 1500,
    "price_unit": "per night",
    "price_label": null,
    "location": "City Centre, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 5,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/amansara/main.webp",
    "gallery": [
      "/hotels/amansara/main.webp",
      "/hotels/amansara/g1.webp",
      "/hotels/amansara/g2.webp",
      "/hotels/amansara/g3.webp"
    ],
    "highlights": [
      "Aman Ultra-Luxury",
      "Located in City Centre, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Suite",
        "price": 1500,
        "guests": 2
      },
      {
        "name": "Courtyard Suite",
        "price": 1500,
        "guests": 2
      },
      {
        "name": "Pool Suite",
        "price": 1500,
        "guests": 2
      },
      {
        "name": "Junior Pool Suite",
        "price": 1500,
        "guests": 2
      },
      {
        "name": "Two-Bedroom Pool Suite",
        "price": 1500,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-amansara",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Raffles Grand Hotel d'Angkor",
    "slug": "raffles-grand-hotel-angkor",
    "description": "A historic Siem Reap landmark blending French-Cambodian heritage with modern comfort. Choose from elegant State and Landmark Rooms, signature suites, or a private two-bedroom Royal Villa, with personal Raffles Butler service.",
    "short_description": "Historic Grand Hotel in City Centre, Siem Reap.",
    "price": 315,
    "price_unit": "per night",
    "price_label": null,
    "location": "City Centre, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.9,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/raffles-grand-hotel-angkor/main.webp",
    "gallery": [
      "/hotels/raffles-grand-hotel-angkor/main.webp",
      "/hotels/raffles-grand-hotel-angkor/g1.webp",
      "/hotels/raffles-grand-hotel-angkor/g2.webp",
      "/hotels/raffles-grand-hotel-angkor/g3.webp"
    ],
    "highlights": [
      "Historic Grand Hotel",
      "Located in City Centre, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "State Room Pool View King",
        "price": 315,
        "guests": 2
      },
      {
        "name": "Landmark Room Pool View King",
        "price": 315,
        "guests": 2
      },
      {
        "name": "Colonial Suite King",
        "price": 315,
        "guests": 2
      },
      {
        "name": "Personality Junior Suite King Bed",
        "price": 315,
        "guests": 2
      },
      {
        "name": "Raffles Suite King",
        "price": 315,
        "guests": 2
      },
      {
        "name": "Landmark Suite King",
        "price": 315,
        "guests": 2
      },
      {
        "name": "Two Bedrooms Royal Villa",
        "price": 315,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-raffles-grand-hotel-angkor",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "MotherHome Guesthouse",
    "slug": "motherhome-guesthouse",
    "description": "A budget guesthouse on Wat Bo Street, about a 10-minute walk from the Old Market and Pub Street. Its air-conditioned standard rooms are available with double, twin, or triple beds; guests have free Wi-Fi and bicycle rental.",
    "short_description": "Budget Guesthouse in Wat Bo, Siem Reap.",
    "price": 23,
    "price_unit": "per night",
    "price_label": null,
    "location": "Wat Bo, Siem Reap",
    "duration": null,
    "group_size": "Up to 3 guests per room",
    "rating": 4.6,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/motherhome-guesthouse/main.webp",
    "gallery": [
      "/hotels/motherhome-guesthouse/main.webp",
      "/hotels/motherhome-guesthouse/g1.webp",
      "/hotels/motherhome-guesthouse/g2.webp",
      "/hotels/motherhome-guesthouse/g3.webp"
    ],
    "highlights": [
      "Budget Guesthouse",
      "Located in Wat Bo, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Standard Double Room",
        "price": 23,
        "guests": 2
      },
      {
        "name": "Standard Twin Room",
        "price": 23,
        "guests": 2
      },
      {
        "name": "Standard Triple Room",
        "price": 23,
        "guests": 3
      }
    ],
    "itinerary": [],
    "id": "local-motherhome-guesthouse",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Le-nou Siemreap Guesthouse",
    "slug": "le-nou-siemreap-guesthouse",
    "description": "A guesthouse on Street 63 offering a Double Room for up to two guests and a Double and Single Room for up to three guests, with private bathrooms, free Wi-Fi, and a terrace.",
    "short_description": "Guesthouse in Sala Kamreuk, Siem Reap.",
    "price": 22,
    "price_unit": "per night",
    "price_label": null,
    "location": "Sala Kamreuk, Siem Reap",
    "duration": null,
    "group_size": "Up to 3 guests per room",
    "rating": 4.6,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/le-nou-siemreap-guesthouse/main.webp",
    "gallery": [
      "/hotels/le-nou-siemreap-guesthouse/main.webp",
      "/hotels/le-nou-siemreap-guesthouse/g1.webp",
      "/hotels/le-nou-siemreap-guesthouse/g2.webp"
    ],
    "highlights": [
      "Guesthouse",
      "Located in Sala Kamreuk, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Double Room",
        "price": 22,
        "guests": 2
      },
      {
        "name": "Double and Single Room",
        "price": 22,
        "guests": 3
      }
    ],
    "itinerary": [],
    "id": "local-le-nou-siemreap-guesthouse",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Golden TaKeo Guesthouse",
    "slug": "golden-takeo-guesthouse",
    "description": "A budget guesthouse in quiet Wat Bo Village, a short walk from the Royal Residence and Siem Reap River. Choose from fan-cooled or air-conditioned single, double, and twin rooms. The guesthouse offers free Wi-Fi and a rooftop restaurant.",
    "short_description": "Budget Guesthouse in Wat Bo Village, Siem Reap.",
    "price": 5,
    "price_unit": "per night",
    "price_label": null,
    "location": "Wat Bo Village, Siem Reap",
    "duration": null,
    "group_size": "Up to 2 guests per room",
    "rating": 4.3,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/golden-takeo-guesthouse/main.webp",
    "gallery": [
      "/hotels/golden-takeo-guesthouse/main.webp",
      "/hotels/golden-takeo-guesthouse/g1.webp",
      "/hotels/golden-takeo-guesthouse/g2.webp",
      "/hotels/golden-takeo-guesthouse/g3.webp"
    ],
    "highlights": [
      "Budget Guesthouse",
      "Located in Wat Bo Village, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Single Room – Fan",
        "price": 5,
        "guests": 1,
        "max_price": 7
      },
      {
        "name": "Double Room – Fan",
        "price": 8,
        "guests": 2
      },
      {
        "name": "Single Room – Air Conditioning",
        "price": 7,
        "guests": 1
      },
      {
        "name": "Double Room – Air Conditioning",
        "price": 11,
        "guests": 2
      },
      {
        "name": "Twin Room – Air Conditioning",
        "price": 17,
        "guests": 2
      }
    ],
    "itinerary": [],
    "id": "local-golden-takeo-guesthouse",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "accommodation",
    "latitude": null,
    "longitude": null,
    "title": "Sweet Dreams Guesthouse",
    "slug": "sweet-dreams-guesthouse",
    "description": "A family-run guesthouse on Wat Bo Street with an outdoor pool, restaurant, and free Wi-Fi. Choose from air-conditioned double, twin, and triple rooms, a short walk from the Royal Residence and central Siem Reap.",
    "short_description": "Cozy Guesthouse in Wat Bo, Siem Reap.",
    "price": 11,
    "price_unit": "per night",
    "price_label": null,
    "location": "Wat Bo, Siem Reap",
    "duration": null,
    "group_size": "Up to 3 guests per room",
    "rating": 4.5,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/hotels/sweet-dreams-guesthouse/main.webp",
    "gallery": [
      "/hotels/sweet-dreams-guesthouse/main.webp",
      "/hotels/sweet-dreams-guesthouse/g1.webp",
      "/hotels/sweet-dreams-guesthouse/g2.webp",
      "/hotels/sweet-dreams-guesthouse/g3.webp"
    ],
    "highlights": [
      "Cozy Guesthouse",
      "Located in Wat Bo, Siem Reap",
      "Airport pickup can be added to your stay",
      "Request now, pay nothing today"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Double Air Conditioning",
        "price": 11,
        "guests": 2
      },
      {
        "name": "Twin Air Conditioning",
        "price": 11,
        "guests": 2
      },
      {
        "name": "Triple Air Conditioning",
        "price": 11,
        "guests": 3
      }
    ],
    "itinerary": [],
    "id": "local-sweet-dreams-guesthouse",
    "category": {
      "id": "accommodation",
      "name": "Accommodation",
      "slug": "accommodation",
      "icon": "BedDouble",
      "description": "Guesthouses, boutique hotels and luxury stays in Siem Reap"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "City Tuk-Tuk Rides",
    "slug": "tuk-tuk-city-rides",
    "description": "Short rides around Siem Reap with hotel pickup and drop-off.",
    "short_description": "Short rides around Siem Reap with hotel pickup and drop-off.",
    "price": 5,
    "price_unit": "per ride",
    "price_label": "$5–7 per short ride",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://angkornow.com/images/articles/transport.webp",
    "gallery": [
      "https://angkornow.com/images/articles/transport.webp",
      "https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2025/12/18/1766052670695_campuchia_1.jpeg"
    ],
    "highlights": [
      "Pub Street",
      "Night markets",
      "Restaurants & cafes",
      "Shopping areas"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-tuk-tuk-city-rides",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Temple Tuk-Tuk",
    "slug": "tuk-tuk-angkor-temples",
    "description": "Private tuk-tuk transport between the Angkor temples and your hotel. Up to 4 guests.",
    "short_description": "Private tuk-tuk transport between the Angkor temples and your hotel. Up to 4 guests.",
    "price": 18,
    "price_unit": "per tuk-tuk",
    "price_label": "Small Circuit $18–25 · Grand Circuit $25–30",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "https://res.klook.com/images/fl_lossy.progressive%2Cq_65/c_fill%2Cw_1295%2Ch_863/w_80%2Cx_15%2Cy_15%2Cg_south_west%2Cl_Klook_water_br_trans_yhcmh3/activities/ixn8jrphracrrbwtnwx8/AngkorWatFullDayBigandSmallCircleTour%2CPrivateTuk-Tuk.jpg",
    "gallery": [
      "https://res.klook.com/images/fl_lossy.progressive%2Cq_65/c_fill%2Cw_1295%2Ch_863/w_80%2Cx_15%2Cy_15%2Cg_south_west%2Cl_Klook_water_br_trans_yhcmh3/activities/ixn8jrphracrrbwtnwx8/AngkorWatFullDayBigandSmallCircleTour%2CPrivateTuk-Tuk.jpg",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/2e/d8/01/cambodia-angkor-wat-taxi.jpg?h=1200&s=1&w=1200"
    ],
    "highlights": [
      "Angkor Wat",
      "Angkor Thom",
      "Bayon",
      "Ta Prohm",
      "Small & Grand Circuits"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Small Circuit",
        "price": 18,
        "max_price": 25,
        "guests": 4
      },
      {
        "name": "Grand Circuit",
        "price": 25,
        "max_price": 30,
        "guests": 4
      }
    ],
    "itinerary": [],
    "id": "local-tuk-tuk-angkor-temples",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Countryside Tuk-Tuk",
    "slug": "tuk-tuk-countryside",
    "description": "Take a slower ride through villages and farmland outside town. Custom quote.",
    "short_description": "Take a slower ride through villages and farmland outside town. Custom quote.",
    "price": 0,
    "price_unit": "per tuk-tuk",
    "price_label": "Custom quote",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/52/b8/3a/a-tuk-tuk-driving-through.jpg?h=900&s=1&w=1200",
    "gallery": [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/52/b8/3a/a-tuk-tuk-driving-through.jpg?h=900&s=1&w=1200",
      "https://www.feetdotravel.com/uploads/7/1/0/0/71000831/img-7784_orig.jpg"
    ],
    "highlights": [
      "Local villages",
      "Rice fields",
      "Markets",
      "Rural experiences"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-tuk-tuk-countryside",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Tuk-Tuk Airport Transfer",
    "slug": "tuk-tuk-airport-transfer",
    "description": "Arrange airport pickup, hotel drop-off, or a ride back to the airport.",
    "short_description": "Arrange airport pickup, hotel drop-off, or a ride back to the airport.",
    "price": 20,
    "price_unit": "per tuk-tuk",
    "price_label": "$20–25 per tuk-tuk, each way",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/15/cc/bb/thank-so-much-for-giving.jpg?h=-1&s=1&w=1200",
    "gallery": [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/15/cc/bb/thank-so-much-for-giving.jpg?h=-1&s=1&w=1200",
      "https://images.openai.com/static-rsc-4/O2DSsDULvBsu7vb4EV_B7REEtLA5anWgm-HNM2CpRxpwjss-v6LGz9hRjqc4mqbmEHKue3rgPXI8muI9oiGgYWOppOXHUdT3Be-fn0qKbb68I9M_miF7HMXZSLoL5jVM2StTZv5SdZGHjRyfBAel_lXJfq5GsiLGY2S3ZucT2ck?purpose=inline"
    ],
    "highlights": [
      "Airport pickup",
      "Hotel drop-off",
      "Return transfer",
      "Flight arrival coordination"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Per tuk-tuk, each way",
        "price": 20,
        "max_price": 25,
        "guests": 4
      }
    ],
    "itinerary": [],
    "id": "local-tuk-tuk-airport-transfer",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Sunset & Evening Rides",
    "slug": "tuk-tuk-sunset-evening",
    "description": "Book an evening ride for sunset stops, dinner, or nightlife. Longer routes are quoted.",
    "short_description": "Book an evening ride for sunset stops, dinner, or nightlife. Longer routes are quoted.",
    "price": 5,
    "price_unit": "per ride",
    "price_label": "$5–7 per short ride",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.locationscout.net/2019/06/siem-reap-sunset-cambodia.webp?h=1400&q=80",
    "gallery": [
      "https://images.locationscout.net/2019/06/siem-reap-sunset-cambodia.webp?h=1400&q=80",
      "https://cdn.kiripost.com/static/images/IMG_0585.2e16d0ba.fill-960x540.jpg"
    ],
    "highlights": [
      "Sunset viewpoints",
      "Evening city rides",
      "Dinner",
      "Nightlife"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-tuk-tuk-sunset-evening",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Group Tuk-Tuk Transportation",
    "slug": "tuk-tuk-group",
    "description": "Coordinate multiple tuk-tuks for families, friends, and small groups.",
    "short_description": "Coordinate multiple tuk-tuks for families, friends, and small groups.",
    "price": 0,
    "price_unit": "per tuk-tuk",
    "price_label": "Custom quote by route and vehicle count",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.squarespace-cdn.com/content/v1/59cb18392994cadaaf15d00d/1709325052307-5O8KTLU7EAM2FBPWB5TH/english-speaking-tuk-tuk-drivers.jpg",
    "gallery": [
      "https://images.squarespace-cdn.com/content/v1/59cb18392994cadaaf15d00d/1709325052307-5O8KTLU7EAM2FBPWB5TH/english-speaking-tuk-tuk-drivers.jpg",
      "https://static.independent.co.uk/2025/03/06/15/13/GettyImages-1251253586.jpeg?crop=1967%2C1967%2Cx516.6%2Cy0&height=1200&width=1200"
    ],
    "highlights": [
      "Multiple tuk-tuks",
      "Group pickup",
      "Sightseeing transfers"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-tuk-tuk-group",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Private Airport Pickup",
    "slug": "private-airport-pickup",
    "description": "Your driver meets you at Siem Reap Angkor International Airport and takes you directly to your hotel.",
    "short_description": "Your driver meets you at Siem Reap Angkor International Airport and takes you directly to your hotel.",
    "price": 35,
    "price_unit": "per car",
    "price_label": "From $35 per car",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": true,
    "active": true,
    "image_url": "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D450%2Cheight%3D450%2Cdpr%3D2/tour_img/a3e3fa203afbf2d2.jpeg",
    "gallery": [
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D450%2Cheight%3D450%2Cdpr%3D2/tour_img/a3e3fa203afbf2d2.jpeg",
      "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "highlights": [
      "Airport arrival pickup",
      "Flight tracking",
      "Hotel drop-off"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-private-airport-pickup",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Private Airport Drop-off",
    "slug": "private-airport-dropoff",
    "description": "A private ride from your hotel to Siem Reap Angkor International Airport for your departing flight.",
    "short_description": "A private ride from your hotel to Siem Reap Angkor International Airport for your departing flight.",
    "price": 35,
    "price_unit": "per car",
    "price_label": "From $35 per car",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/images/transport-minivan.webp",
    "gallery": [
      "/images/transport-minivan.webp",
      "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "highlights": [
      "Hotel pickup",
      "Flight details",
      "Airport drop-off"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-private-airport-dropoff",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "City Transfers",
    "slug": "private-city-transfers",
    "description": "Door-to-door private rides around Siem Reap for dining, shopping, and local visits.",
    "short_description": "Door-to-door private rides around Siem Reap for dining, shopping, and local visits.",
    "price": 0,
    "price_unit": "per car",
    "price_label": "Request a quote",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://thumb.tidesquare.com/tour/public/product/PRV3006455682/PRD3013112861/origin/4-145.jpg?type=wide",
    "gallery": [
      "https://thumb.tidesquare.com/tour/public/product/PRV3006455682/PRD3013112861/origin/4-145.jpg?type=wide",
      "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    "highlights": [
      "Hotel pickup",
      "Flexible drop-off",
      "Private vehicle"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-private-city-transfers",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Angkor Temple Transportation",
    "slug": "private-angkor-temple-transport",
    "description": "Private vehicle and driver for a flexible day visiting the Angkor temple area.",
    "short_description": "Private vehicle and driver for a flexible day visiting the Angkor temple area.",
    "price": 50,
    "price_unit": "per vehicle",
    "price_label": "From $50 per vehicle",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/images/transport-minivan.webp",
    "gallery": [
      "/images/transport-minivan.webp"
    ],
    "highlights": [
      "Hotel pickup",
      "Angkor Wat",
      "Angkor Thom",
      "Ta Prohm",
      "Custom route"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-private-angkor-temple-transport",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Family & Group Car",
    "slug": "family-group-car",
    "description": "Choose a larger SUV or minivan for families and groups travelling together.",
    "short_description": "Choose a larger SUV or minivan for families and groups travelling together.",
    "price": 45,
    "price_unit": "per vehicle",
    "price_label": "From $45 per vehicle",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/f8/cf/84/toyota-hiace-taxi.jpg?h=1200&s=1&w=1200",
    "gallery": [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/f8/cf/84/toyota-hiace-taxi.jpg?h=1200&s=1&w=1200",
      "https://www.phoadventure.com/uploads/0000/7/2026/04/30/copilot-20260430-133215.png"
    ],
    "highlights": [
      "SUVs",
      "Minivans",
      "Group pickup",
      "Luggage space"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-family-group-car",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Intercity Transfers",
    "slug": "private-intercity-transfers",
    "description": "Private long-distance transfers from Siem Reap to destinations across Cambodia.",
    "short_description": "Private long-distance transfers from Siem Reap to destinations across Cambodia.",
    "price": 65,
    "price_unit": "per vehicle",
    "price_label": "From $65 per vehicle",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://vietnambudgetcarrental.com/vnt_upload/carrental/12_2023/private-car-phnom-penh-to-ho-chi-minh_1.jpg",
    "gallery": [
      "https://vietnambudgetcarrental.com/vnt_upload/carrental/12_2023/private-car-phnom-penh-to-ho-chi-minh_1.jpg",
      "https://thumb.tidesquare.com/tour/public/product/PRV3006455682/PRD3013112861/origin/10-145.jpg?type=wide"
    ],
    "highlights": [
      "Battambang",
      "Phnom Penh",
      "Kampot",
      "Custom destinations"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-private-intercity-transfers",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Private Car with Driver",
    "slug": "private-car-with-driver",
    "description": "Keep a private driver for a half-day or full-day itinerary with planned stops.",
    "short_description": "Keep a private driver for a half-day or full-day itinerary with planned stops.",
    "price": 0,
    "price_unit": "per car",
    "price_label": "Request a quote",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "gallery": [
      "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://thumb.tidesquare.com/tour/public/product/PRV3006455682/PRD3013112861/origin/4-145.jpg?type=wide"
    ],
    "highlights": [
      "4-hour hire",
      "8-hour hire",
      "Additional stops by arrangement"
    ],
    "included": [],
    "excludes": [],
    "options": [],
    "itinerary": [],
    "id": "local-private-car-with-driver",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Bicycle Rental",
    "slug": "bicycle-rental",
    "description": "City, mountain, road, tandem and child-seat bikes. Helmet and keylock included. Pick your bike and number of days.",
    "short_description": "City, mountain, road, tandem and child-seat bikes. Helmet and keylock included. Pick your bike and number of days.",
    "price": 3,
    "price_unit": "per day",
    "price_label": "From $3 per day",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://www.angkorcyclingtour.asia/uploads/images/Gallery/Bike-Rental-Type/4.jpg",
    "gallery": [
      "https://www.angkorcyclingtour.asia/uploads/images/Gallery/Bike-Rental-Type/4.jpg",
      "https://travellinggizzard.com/content/images/2024/02/siem-reap-bicycle-rental.jpg"
    ],
    "highlights": [
      "Helmet and keylock included",
      "Daily rental"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Mountain Bike (GIANT)",
        "price": 6,
        "guests": 1
      },
      {
        "name": "Mountain Bike (TREK)",
        "price": 12,
        "guests": 1
      },
      {
        "name": "Road Bike (GIANT)",
        "price": 30,
        "guests": 1
      },
      {
        "name": "Tandem Bike (ASAMA)",
        "price": 10,
        "guests": 1
      },
      {
        "name": "Mountain Bike Tag Along (GIANT)",
        "price": 12,
        "guests": 1
      },
      {
        "name": "Mountain Bike with Child Seat (GIANT)",
        "price": 9,
        "guests": 1
      },
      {
        "name": "Mountain Bike with Child Seat (TREK)",
        "price": 15,
        "guests": 1
      },
      {
        "name": "Touring Bike",
        "price": 6,
        "guests": 1
      },
      {
        "name": "City Bike (3 gears, basket & light)",
        "price": 3,
        "guests": 1
      }
    ],
    "itinerary": [],
    "id": "local-bicycle-rental",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Motorcycle & Scooter Rental",
    "slug": "motorcycle-scooter-rental",
    "description": "Automatic and semi-automatic models for confident riders. Helmet included. Rates are per 24-hour day.",
    "short_description": "Automatic and semi-automatic models for confident riders. Helmet included. Rates are per 24-hour day.",
    "price": 10,
    "price_unit": "per day",
    "price_label": "From $10 per day",
    "location": "Siem Reap",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "https://global.honda/content/dam/site/global-jp/news-new/cq_img/2013/2130522-zoomerx_01.jpg",
    "gallery": [
      "https://global.honda/content/dam/site/global-jp/news-new/cq_img/2013/2130522-zoomerx_01.jpg",
      "https://xedienbaonam.com/mediacenter/media/images/1550/products/1550/2841/s1000_1000/xe-ga-honda-zoomer-x-110cc-mau-vang-1611734922.png"
    ],
    "highlights": [
      "Helmet included",
      "Automatic & semi-automatic",
      "Per 24-hour day"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Honda Zoomer X 110cc · automatic",
        "price": 10,
        "guests": 1
      },
      {
        "name": "Honda Scoopy 110cc (2026) · automatic",
        "price": 15,
        "guests": 1
      },
      {
        "name": "Honda Click 125cc · automatic",
        "price": 10,
        "guests": 1
      },
      {
        "name": "Honda Click 125cc Gen 5 · automatic",
        "price": 13,
        "guests": 1
      },
      {
        "name": "Honda PCX · automatic",
        "price": 15,
        "guests": 1
      },
      {
        "name": "Yamaha PG1 115cc (2026) · semi-auto",
        "price": 18,
        "guests": 1
      },
      {
        "name": "Honda ADV 160cc (2026) · automatic",
        "price": 45,
        "guests": 1
      },
      {
        "name": "Honda Dream 125cc · semi-auto",
        "price": 10,
        "guests": 1
      }
    ],
    "itinerary": [],
    "id": "local-motorcycle-scooter-rental",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  },
  {
    "category_id": "transport",
    "latitude": null,
    "longitude": null,
    "title": "Intercity Bus & Minivan",
    "slug": "intercity-bus-minivan",
    "description": "Shared bus and minivan transfers between Siem Reap, Phnom Penh, Battambang, Poi Pet and Sihanoukville. Choose a route and date; TOS confirms supplier seats, departure time and the final fare before you pay.",
    "short_description": "Shared intercity bus & minivan routes across Cambodia.",
    "price": 8.47,
    "price_unit": "per person",
    "price_label": "From $8.47 per person",
    "location": "Cambodia (intercity)",
    "duration": null,
    "group_size": null,
    "rating": 0,
    "review_count": 0,
    "featured": false,
    "active": true,
    "image_url": "/images/transport-bus.webp",
    "gallery": [
      "/images/transport-bus.webp",
      "/images/transport-minivan.webp"
    ],
    "highlights": [
      "Express & VIP minivans",
      "VIP seater and sleeper buses",
      "Air conditioning",
      "Fare is indicative — TOS confirms the final price"
    ],
    "included": [],
    "excludes": [],
    "options": [
      {
        "name": "Siem Reap → Phnom Penh",
        "price": 13.85,
        "guests": 1
      },
      {
        "name": "Siem Reap → Battambang",
        "price": 8.47,
        "guests": 1
      },
      {
        "name": "Siem Reap → Poi Pet",
        "price": 8.47,
        "guests": 1
      },
      {
        "name": "Siem Reap → Sihanoukville",
        "price": 29.43,
        "guests": 1
      },
      {
        "name": "Phnom Penh → Battambang",
        "price": 10.39,
        "guests": 1
      },
      {
        "name": "Phnom Penh → Sihanoukville",
        "price": 14.84,
        "guests": 1
      },
      {
        "name": "Phnom Penh → Poi Pet",
        "price": 16.08,
        "guests": 1
      },
      {
        "name": "Battambang → Poi Pet",
        "price": 8.91,
        "guests": 1
      }
    ],
    "itinerary": [],
    "id": "local-intercity-bus-minivan",
    "category": {
      "id": "transport",
      "name": "Transport",
      "slug": "transport",
      "icon": "Car",
      "description": "Tuk-tuks, private cars, airport transfers, bikes and buses"
    }
  }
];

export function getLocalListing(slug: string): Listing | undefined {
  return LOCAL_LISTINGS.find((item) => item.slug === slug);
}

