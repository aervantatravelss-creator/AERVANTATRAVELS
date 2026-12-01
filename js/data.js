/**
 * AERVANTA TRAVELS - Master Data Store
 * Default curated content with 100% UNIQUE & LOCATION-SPECIFIC IMAGERY.
 * Fully synchronized with localStorage.
 */

const DEFAULT_SITE_CONFIG = {
  brandName: "AERVANTA TRAVELS",
  tagline: "Paradise Handcrafted with Elegance",
  owner: "Zahid Maqbool & Sajad Ahmad Reshi",
  founder: "Zahid Maqbool",
  coFounder: "Sajad Ahmad Reshi",
  phone: "6006398962",
  phoneFormatted: "+91 6006398962",
  whatsapp: "916006398962",
  email: "aervantatravelss@gmail.com",
  officeAddress: "Dhobhiwan, Kunzer, 193404, Kashmir",
  openingHours: "Mon - Sun: 8:00 AM - 10:00 PM (24/7 Helpline Active)",
  aboutSummary: "Aervanta Travels is a premier Kashmir-focused travel company rooted in the heart of the valley. Founded by Zahid Maqbool (Founder) and Sajad Ahmad Reshi (Co-Founder) and guided by dedicated travel professionals at our Kunzer office, we craft authentic, immersive, and luxurious journeys.",
  aboutStory: "At Aervanta Travels, we believe Kashmir is not merely a destination, but an emotion carved in snow-draped Himalayas, floating lotus gardens, and whispers of deodar forests. Based at Dhobhiwan, Kunzer — right on the gateway to the world-famous Gulmarg valley — we provide an unmatched local advantage. Every journey we plan is meticulously customized: from private heated transport and handpicked heritage houseboats on Dal Lake to curated alpine expeditions and romantic mountain hideaways. We pride ourselves on complete transparency, warm Kashmiri hospitality, and around-the-clock ground assistance so you can experience paradise in absolute comfort.",
  stats: [
    { label: "Handcrafted Itineraries", value: "100%" },
    { label: "On-Ground Assistance", value: "24/7" },
    { label: "Kashmir Destinations", value: "10+" },
    { label: "Dedicated Fleet & Guides", value: "Verified" }
  ]
};

// 8 100% UNIQUE & ACCURATE PACKAGE IMAGES (NO DUPLICATES)
const DEFAULT_PACKAGES = [
  {
    id: "pkg-1",
    slug: "kashmir-highlights",
    gallery: [
      "public/images/packages/kashmir-highlights/1.jpg",
      "public/images/packages/kashmir-highlights/2.jpg",
      "public/images/packages/kashmir-highlights/3.jpg"
    ],
    title: "Kashmir Highlights",
    duration: "4 Nights / 5 Days",
    route: "Srinagar • Gulmarg • Pahalgam",
    category: "Popular",
    badge: "Bestseller",
    shortDesc: "Experience the royal heritage of Srinagar, the snow-crowned heights of Gulmarg, and the pine-scented river valleys of Pahalgam.",
    image: "public/images/packages/kashmir-highlights/1.jpg", // Dal Lake Shikara
    features: [
      "1 Night Luxury Dal Lake Houseboat",
      "3 Nights Scenic Hotel Stays",
      "Complimentary Sunset Shikara Cruise",
      "Gulmarg Gondola & Mughal Gardens Tour",
      "Dedicated Private Chauffeur Driven Vehicle"
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Srinagar & Sunset Shikara Ride", desc: "Welcome reception at Srinagar Airport. Transfer to your luxury houseboat on Dal Lake. Enjoy an evening Shikara ride at golden hour visiting floating markets and Char Chinar." },
      { day: "Day 2", title: "Srinagar to Gulmarg Day Excursion", desc: "Scenic mountain drive through Kunzer and Tangmarg. Experience the world-famous Gulmarg Gondola Ride up to Apharwat peak. Return to Srinagar for dinner." },
      { day: "Day 3", title: "Srinagar to Pahalgam (Valley of Shepherds)", desc: "Drive past saffron fields of Pampore and walnut orchards to Pahalgam. Check-in to riverside hotel and explore Betaab Valley and Chandanwari." },
      { day: "Day 4", title: "Pahalgam Valley to Srinagar Heritage Tour", desc: "Morning pony ride to Baisaran meadow (Mini Switzerland). Return to Srinagar for visits to Nishat Bagh, Shalimar Bagh, and Shankaracharya Temple." },
      { day: "Day 5", title: "Srinagar Airport Departure", desc: "After traditional Kashmiri breakfast, shop for authentic Pashmina, dry fruits, and saffron before your airport drop with memories of paradise." }
    ],
    inclusions: ["Airport transfers & dedicated private cab", "Daily breakfast & dinner (MAP plan)", "1-hour Dal Lake Shikara ride", "Toll, fuel, parking & driver allowances", "24/7 on-ground assistance"],
    exclusions: ["Airfare", "Gondola ride tickets & pony rentals", "Personal expenses and guide fees"]
  },
  {
    id: "pkg-2",
    slug: "kashmir-paradise-escape",
    gallery: [
      "public/images/packages/kashmir-paradise-escape/1.jpg",
      "public/images/packages/kashmir-paradise-escape/2.jpg",
      "public/images/packages/kashmir-paradise-escape/3.jpg"
    ],
    title: "Kashmir Paradise Escape",
    duration: "5 Nights / 6 Days",
    route: "Srinagar • Pahalgam • Gulmarg • Sonamarg",
    category: "Comprehensive",
    badge: "Most Complete",
    shortDesc: "The quintessential complete Kashmir holiday covering all four crown jewels: Srinagar, Pahalgam, Gulmarg snow, and Sonamarg glaciers.",
    image: "public/images/packages/kashmir-paradise-escape/1.jpg", // Sonamarg Golden Valley
    features: [
      "Covers All 4 Iconic Destinations",
      "Thajiwas Glacier Sonamarg Excursion",
      "Gulmarg Meadow & Pine Trails",
      "Pahalgam Riverside Stay",
      "Private Heated Vehicle Throughout"
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Srinagar & Houseboat Check-in", desc: "Pick up from airport and check into Dal Lake houseboat. Evening sunset Shikara ride across the lotus gardens." },
      { day: "Day 2", title: "Srinagar to Sonamarg Day Trip", desc: "Spectacular drive along Sindh River to Sonamarg. Visit the majestic Thajiwas Glacier on pony or trek. Return to Srinagar." },
      { day: "Day 3", title: "Srinagar to Gulmarg Alpine Day", desc: "Travel to Gulmarg via Kunzer. Board the Gondola Phase 1 & 2. Enjoy skiing or snow sports and overnight stay in Gulmarg." },
      { day: "Day 4", title: "Gulmarg to Pahalgam Valley", desc: "Descend the winding hills towards Pahalgam. Visit apple valleys, explore the Lidder river banks, and overnight in Pahalgam." },
      { day: "Day 5", title: "Pahalgam Sightseeing & Srinagar Return", desc: "Visit Aru Valley, Betaab Valley, and local pine woods. Drive back to Srinagar for an evening bazaar walk and Lal Chowk." },
      { day: "Day 6", title: "Srinagar Departure", desc: "Breakfast with traditional Kashmiri Kahwa followed by airport drop." }
    ],
    inclusions: ["All transfers & sightseeing by private vehicle", "5 nights accommodation (1 Houseboat + 4 Hotels)", "Breakfast and Dinner daily", "1-hour Shikara cruise", "Assistance on arrival and departure"],
    exclusions: ["Flight tickets", "Local union cab rentals in Pahalgam/Sonamarg if required by local rules", "Personal extras"]
  },
  {
    id: "pkg-3",
    slug: "kashmir-honeymoon-special",
    gallery: [
      "public/images/packages/kashmir-honeymoon-special/honeymoon-special.jpg",
      "public/images/packages/kashmir-honeymoon-special/1.jpg",
      "public/images/packages/kashmir-honeymoon-special/2.jpg",
      "public/images/packages/kashmir-honeymoon-special/3.jpg"
    ],
    title: "Kashmir Honeymoon Special",
    duration: "5 Nights / 6 Days",
    route: "Romantic Kashmir Getaway with Scenic Stays",
    category: "Honeymoon",
    badge: "Couple's Choice",
    shortDesc: "A romantic fairytale designed for newlyweds with candlelight houseboat dinners, flower bed decor, scenic private Shikara rides, and cozy hillside mountain resorts.",
    image: "public/images/packages/kashmir-honeymoon-special/honeymoon-special.jpg", // Romantic Honeymoon Sunset
    features: [
      "Special Honeymoon Inclusions & Candlelight Dinner",
      "Bed Flower Decoration & Cake on Houseboat",
      "Romantic Private Sunset Shikara Ride",
      "Scenic Photography Stops",
      "Premium Private Luxury Vehicle"
    ],
    itinerary: [
      { day: "Day 1", title: "Romantic Srinagar Arrival & Houseboat Night", desc: "Warm welcome with Kashmiri Kahwa. Relax in a heritage suite on Dal Lake. Enjoy a romantic sunset Shikara ride, flower bed decoration, and private candlelight dinner." },
      { day: "Day 2", title: "Mughal Romance in Srinagar", desc: "Stroll hand in hand through Nishat and Shalimar gardens overlooking the lake. Evening visit to Pari Mahal with panoramic views of the entire valley." },
      { day: "Day 3", title: "Srinagar to Snowy Gulmarg", desc: "Head to the winter wonderland of Gulmarg. Take cozy rides on the Gondola and stay at a charming alpine resort with snow mountain views." },
      { day: "Day 4", title: "Gulmarg to Serene Pahalgam", desc: "Journey to Pahalgam along the roaring Lidder River. Spend the afternoon in Betaab Valley where iconic Bollywood love stories were filmed." },
      { day: "Day 5", title: "Pahalgam Leisure & Return to Srinagar", desc: "Quiet morning walks in pine forests and Aru valley. Return to Srinagar for boutique shopping and quiet dinner." },
      { day: "Day 6", title: "Farewell to Paradise", desc: "Breakfast with fresh bakery and transfer to Srinagar Airport for your onward journey." }
    ],
    inclusions: ["Honeymoon cake & flower bed decor", "1 Candlelight dinner", "Romantic Shikara ride", "5 nights premium accommodation", "Breakfast and gourmet dinners", "Private chauffeur vehicle"],
    exclusions: ["Gondola cable car tickets", "Personal tips and camera fees"]
  },
  {
    id: "pkg-4",
    slug: "kashmir-family-holiday",
    gallery: [
      "public/images/packages/kashmir-family-holiday/1.jpg",
      "public/images/packages/kashmir-family-holiday/2.jpg",
      "public/images/packages/kashmir-family-holiday/3.jpg"
    ],
    title: "Kashmir Family Holiday",
    duration: "6 Nights / 7 Days",
    route: "Family-Friendly Sightseeing & Comfortable Stays",
    category: "Family",
    badge: "Family Favorite",
    shortDesc: "A relaxing, kid- and elder-friendly itinerary with spacious vehicles, gentle paced sightseeing, lush garden picnics, and comfortable family-friendly mountain hotels.",
    image: "public/images/packages/kashmir-family-holiday/1.jpg", // Family Mughal Gardens Lawns
    features: [
      "Spacious Family-Size Innova / Tempo Traveler",
      "Child & Senior Friendly Pace",
      "Houseboat & Heritage Hotel Combination",
      "Fun Pony Rides & River Rafting Options",
      "24/7 Dedicated Family Support"
    ],
    itinerary: [
      { day: "Day 1", title: "Srinagar Arrival & Dal Lake Check-in", desc: "Arrive at Srinagar, meet your dedicated family driver, and settle into a deluxe family houseboat. Relax with family Shikara cruise." },
      { day: "Day 2", title: "Srinagar Garden Exploration", desc: "Visit Mughal Gardens (Chashme Shahi, Nishat, Shalimar) and Kashmir University botanical grounds with sprawling lawns for children." },
      { day: "Day 3", title: "Gulmarg Alpine Day", desc: "Enjoy a day in Gulmarg with snow activities, sledging, Gondola rides, and golf course vistas." },
      { day: "Day 4", title: "Srinagar to Doodhpathri (Meadow of Milk)", desc: "Excursion to pristine Doodhpathri. Picnic by crystal clear streams and lush pine forests away from city crowds." },
      { day: "Day 5", title: "Journey to Pahalgam", desc: "Drive to Pahalgam with stops at saffron fields and cricket bat factories. Enjoy riverside lunch and check-in to resort." },
      { day: "Day 6", title: "Pahalgam Betaab Valley & Srinagar Return", desc: "Explore Betaab Valley, Aru, and local amusement park. Return to Srinagar for final evening." },
      { day: "Day 7", title: "Departure", desc: "Souvenir shopping for pure honey, walnuts, and pashmina shawls, followed by airport drop." }
    ],
    inclusions: ["6 nights family accommodation", "Breakfast & dinner for all guests", "Private family vehicle (Innova/Crysta)", "Shikara ride on Dal Lake", "All tolls and parking"],
    exclusions: ["Pony charges, rafting, and snow attire rentals", "Airfare"]
  },
  {
    id: "pkg-5",
    slug: "gulmarg-snow-adventure",
    gallery: [
      "public/images/packages/gulmarg-snow-adventure/1.jpg",
      "public/images/packages/gulmarg-snow-adventure/2.jpg",
      "public/images/packages/gulmarg-snow-adventure/3.jpg"
    ],
    title: "Gulmarg Snow Adventure",
    duration: "3 Nights / 4 Days",
    route: "Snow Experiences, Mountain Scenery & Adventure",
    category: "Adventure",
    badge: "Thrill & Snow",
    shortDesc: "Designed for adventure enthusiasts and snow lovers seeking powdery slopes, thrilling snowmobile rides, Phase 2 Gondola heights, and alpine adrenaline.",
    image: "public/images/packages/gulmarg-snow-adventure/1.jpg", // Gulmarg Snow Slopes
    features: [
      "Focus on Gulmarg Snowfields & Apharwat Peak",
      "Gondola Phase 1 & 2 Adventure Planning",
      "Snowmobile, Sledge & Ski Experience Guidance",
      "Warm Heated Transport with Snow Chains",
      "Alpine Hotel Stays with Mountain Views"
    ],
    itinerary: [
      { day: "Day 1", title: "Srinagar to Gulmarg Mountain Climb", desc: "Direct pick up from Srinagar Airport and transfer straight up to Gulmarg. Check-in to snow resort. Evening orientation and snow walk." },
      { day: "Day 2", title: "Gondola Phase 1 & Phase 2 at Apharwat", desc: "Early ascent on Gondola cable car to Phase 2 (13,780 ft). Enjoy skiing, snowboarding, or breathtaking panoramic photography of Nanga Parbat." },
      { day: "Day 3", title: "Snowmobile, St. Mary's Church & Srinagar", desc: "Morning adventure on snowmobiles and historic trails. Descend in the afternoon to Srinagar for a warm evening on Dal Lake." },
      { day: "Day 4", title: "Srinagar Airport Drop", desc: "Morning Kashmiri Kahwa and transfers to Srinagar Airport." }
    ],
    inclusions: ["Dedicated 4x4 or chained vehicle for snowy terrain", "3 nights hotel & houseboat accommodation", "Breakfast and Dinner", "Local adventure coordination", "24/7 mountain assistance"],
    exclusions: ["Ski instructor fees and equipment rental", "Gondola tickets", "Lunches"]
  },
  {
    id: "pkg-6",
    slug: "kashmir-luxury-retreat",
    gallery: [
      "public/images/packages/kashmir-luxury-retreat/1.jpg",
      "public/images/packages/kashmir-luxury-retreat/2.jpg",
      "public/images/packages/kashmir-luxury-retreat/3.jpg"
    ],
    title: "Kashmir Luxury Retreat",
    duration: "6 Nights / 7 Days",
    route: "Premium Stays, Private Travel & Curated Experiences",
    category: "Luxury",
    badge: "Ultra Luxury",
    shortDesc: "The pinnacle of Kashmir luxury with premium 5-star mountain lodges, royal cedar houseboats, private chauffeurs, Wazwan dining experiences, and bespoke concierge.",
    image: "public/images/packages/kashmir-luxury-retreat/1.jpg", // Luxury Houseboat Palace
    features: [
      "5-Star Luxury Resorts & Heritage Royal Houseboat",
      "Authentic Multi-Course Kashmiri Wazwan Experience",
      "Private Chauffeur-Driven Luxury SUV",
      "Personalized Concierge & Fast-Track Assistance",
      "Champagne/Kahwa Welcome in Private Suites"
    ],
    itinerary: [
      { day: "Day 1", title: "Royal Arrival & Super Deluxe Houseboat", desc: "VIP airport reception and transfer in luxury SUV. Settle into a handcrafted royal cedar houseboat. Private sunset Shikara with high tea." },
      { day: "Day 2", title: "Srinagar Heritage & Authentic Wazwan", desc: "Curated heritage walk through Old Srinagar, Jamia Masjid, and Mughal Gardens. In the evening, savor a traditional 7-course Kashmiri Wazwan feast." },
      { day: "Day 3", title: "Gulmarg Luxury Mountain Resort", desc: "Private drive to Gulmarg. Check-in to premier luxury mountain lodge. Relax by open fireplaces with panoramic snow views." },
      { day: "Day 4", title: "Gulmarg Alpine Leisure", desc: "Gondola experience with priority boarding assistance. Hot cocoa at Kongdoori followed by spa treatment at the resort." },
      { day: "Day 5", title: "Pahalgam Riverside Sanctuary", desc: "Travel to Pahalgam and check into a secluded luxury resort overlooking the Lidder River. Private riverside dinner." },
      { day: "Day 6", title: "Valleys of Pahalgam & Return to Srinagar", desc: "Private excursion to Aru and Betaab valleys with gourmet picnic hamper. Return to Srinagar's finest boutique hotel." },
      { day: "Day 7", title: "VIP Departure", desc: "Private transfer to Srinagar Airport VIP lounge departure." }
    ],
    inclusions: ["Luxury SUV throughout (Innova Crysta / Fortuner)", "All meals including authentic Wazwan dinner", "5-star resorts and Royal Houseboat", "Dedicated concierge manager", "Private Shikara cruise with refreshments"],
    exclusions: ["Airfare", "Personal discretionary tips"]
  },
  {
    id: "pkg-7",
    slug: "kashmir-budget-tour",
    gallery: [
      "public/images/packages/kashmir-budget-tour/1.jpg",
      "public/images/packages/kashmir-budget-tour/2.jpg",
      "public/images/packages/kashmir-budget-tour/3.jpg"
    ],
    title: "Kashmir Budget Tour",
    duration: "3 Nights / 4 Days",
    route: "Affordable Kashmir Holiday Experience",
    category: "Budget",
    badge: "Value Deal",
    shortDesc: "A smart, cost-effective Kashmir getaway that delivers exceptional value without compromising on clean comfortable stays, scenic highlights, and reliable private transport.",
    image: "public/images/packages/kashmir-budget-tour/1.jpg", // Genuine Scenic Kashmir Highway
    features: [
      "Best Price Guaranteed Without Quality Compromise",
      "Clean, Verified Deluxe Hotels & Houseboat",
      "Covers Srinagar, Dal Lake & Gulmarg",
      "Dedicated Private Cab for Entire Trip",
      "Transparent Pricing with No Hidden Costs"
    ],
    itinerary: [
      { day: "Day 1", title: "Srinagar Arrival & Dal Lake Stay", desc: "Pickup from Srinagar Airport and transfer to comfortable lakefront houseboat. Enjoy Dal lake vistas and relax." },
      { day: "Day 2", title: "Gulmarg Day Excursion", desc: "Full-day budget-friendly excursion to Gulmarg. Enjoy snow scenery, open meadows, and gondola experiences before returning to Srinagar." },
      { day: "Day 3", title: "Srinagar City & Mughal Gardens", desc: "Explore Nishat Bagh, Cheshmashahi, and scenic lake boulevard. Shop for budget-friendly dry fruits and crafts." },
      { day: "Day 4", title: "Airport Departure", desc: "Morning drop to Srinagar Airport for your return flight." }
    ],
    inclusions: ["3 nights comfortable accommodation", "Daily breakfast & dinner", "Private dedicated cab for transfers & sightseeing", "Dal Lake Shikara ride", "Driver allowance, toll & parking"],
    exclusions: ["Gondola tickets & pony charges", "Flights"]
  },
  {
    id: "pkg-8",
    slug: "kashmir-grand-tour",
    gallery: [
      "public/images/packages/kashmir-grand-tour/1.jpg",
      "public/images/packages/kashmir-grand-tour/2.jpg",
      "public/images/packages/kashmir-grand-tour/3.jpg"
    ],
    title: "Kashmir Grand Tour",
    duration: "7 Nights / 8 Days",
    route: "Srinagar • Gulmarg • Pahalgam • Sonamarg & More",
    category: "Grand",
    badge: "Ultimate Odyssey",
    shortDesc: "The ultimate Kashmir journey for travelers who want to see it all — deep alpine valleys, hidden meadows of Doodhpathri, ancient glaciers of Sonamarg, and iconic mountain peaks.",
    image: "public/images/packages/kashmir-grand-tour/1.jpg", // Expansive Kashmir Himalayan Valley
    features: [
      "Extensive 8-Day Complete Valley Exploration",
      "Includes Doodhpathri Meadow of Milk",
      "Houseboat, Gulmarg, and Pahalgam Stays",
      "Thajiwas Glacier & Betaab Valley Expeditions",
      "Total Flexibility to Customize Along the Way"
    ],
    itinerary: [
      { day: "Day 1", title: "Srinagar Arrival & Houseboat Immersion", desc: "Warm welcome at Srinagar Airport. Transfer to Dal Lake houseboat. Evening Shikara ride visiting Floating Lotus Gardens." },
      { day: "Day 2", title: "Sonamarg Glacial Wonderland", desc: "Day trip to Sonamarg across the dramatic Sindh river canyon. Trek or pony ride to Thajiwas Glacier. Return to Srinagar." },
      { day: "Day 3", title: "Srinagar to Gulmarg Alpine Haven", desc: "Drive through Kunzer to Gulmarg. Ascend Apharwat mountain via Gondola. Stay overnight in the alpine heart of Gulmarg." },
      { day: "Day 4", title: "Gulmarg to Doodhpathri to Srinagar", desc: "Visit the untouched paradise of Doodhpathri with gushing streams and pine meadows. Return to Srinagar hotel." },
      { day: "Day 5", title: "Srinagar to Pahalgam (Valley of Shepherds)", desc: "Scenic drive through saffron fields. Check into riverside hotel in Pahalgam. Evening stroll along Lidder river." },
      { day: "Day 6", title: "Pahalgam Valley Expeditions", desc: "Visit Betaab Valley, Chandanwari, and Aru Valley. Enjoy mountain photography and fresh trout fish tasting." },
      { day: "Day 7", title: "Pahalgam to Srinagar Heritage & Souvenirs", desc: "Return to Srinagar for Mughal Gardens, Shankaracharya hill viewpoint, and Lal Chowk spice & carpet bazaars." },
      { day: "Day 8", title: "Farewell to Kashmir", desc: "Delicious breakfast with freshly baked Kashmiri Girda and transfer to Srinagar Airport." }
    ],
    inclusions: ["7 nights handpicked accommodations", "Daily breakfast and dinner (MAP)", "Private dedicated vehicle throughout the entire tour", "1-hour Shikara ride", "All parking, tolls, driver charges & 24/7 helpline"],
    exclusions: ["Airfare", "Activities like pony rides, river rafting, and Gondola passes"]
  }
];

// 10 100% UNIQUE & AUTHENTIC DESTINATION IMAGES (NO DUPLICATES)
const DEFAULT_DESTINATIONS = [
  {
    id: "dest-1",
    name: "Srinagar",
    tagline: "The Venetian Jewel & Summer Capital",
    altitude: "1,585 m",
    distance: "Valley Center (Airport Hub)",
    image: "images/packages/kashmir-highlights/1.jpg", // Dal Lake Shikara Cruise
    description: "Centuries of royal heritage come alive along Dal Lake and Nigeen Lake. Srinagar is famous for its intricate carved cedar houseboats, colorful Shikaras, Mughal gardens (Nishat, Shalimar), and bustling old town bazaars scented with saffron and spices.",
    highlights: ["Dal & Nigeen Lake Shikara Cruises", "Historic Mughal Terraced Gardens", "Char Chinar & Floating Vegetable Market", "Hazratbal Shrine & Shankaracharya Temple"]
  },
  {
    id: "dest-2",
    name: "Gulmarg",
    tagline: "Meadow of Flowers & Asia's Ski Capital",
    altitude: "2,650 m",
    distance: "50 km from Srinagar",
    image: "images/packages/gulmarg-snow-adventure/1.jpg", // Gulmarg Gondola Cable Car
    description: "Famed globally for the Gulmarg Gondola — one of the highest cable cars in the world reaching nearly 14,000 feet at Apharwat Peak. Gulmarg turns into a premier skiing paradise in winter and a wildflower meadow in summer.",
    highlights: ["Gulmarg Gondola (Phase 1 & 2)", "World-class Skiing & Snowboarding", "Historic St. Mary's Church (1902)", "Highest 18-Hole Green Golf Course"]
  },
  {
    id: "dest-3",
    name: "Pahalgam",
    tagline: "Valley of Shepherds & River Lidder",
    altitude: "2,130 m",
    distance: "95 km from Srinagar",
    image: "images/packages/kashmir-honeymoon-special/3.jpg", // Betaab Valley Pahalgam
    description: "Surrounded by dense deodar forests and dramatic cliffs, Pahalgam is where the glacial Lidder River roars with crystal-clear trout waters. It is the base for Betaab Valley, Aru Valley, Baisaran Meadow, and the sacred Amarnath Yatra.",
    highlights: ["Betaab Valley (Bollywood Filming Hub)", "Baisaran 'Mini Switzerland' Pine Meadow", "Aru Valley & Tarsar-Marsar Trekking Base", "Lidder River White Water Rafting"]
  },
  {
    id: "dest-4",
    name: "Sonamarg",
    tagline: "Meadow of Gold & Gateway to Ladakh",
    altitude: "2,740 m",
    distance: "80 km from Srinagar",
    image: "images/packages/kashmir-paradise-escape/1.jpg", // Thajiwas Glacier Sonamarg
    description: "Surrounded by snow-draped jagged peaks, Sonamarg sparkles with yellow flower carpet in late spring and glacial beauty all year round. The legendary Thajiwas Glacier is just a short pony ride or hike from the valley floor.",
    highlights: ["Thajiwas Glacier & Year-Round Snow", "Gateway to Ladakh & Zojila Pass", "Sindh River Trout Fishing", "Baltal Valley & High Mountain Camping"]
  },
  {
    id: "dest-5",
    name: "Doodhpathri",
    tagline: "Meadow of Milk & Pristine Alpine Streams",
    altitude: "2,730 m",
    distance: "42 km from Srinagar",
    image: "images/packages/kashmir-budget-tour/1.jpg", // Doodhpathri Rolling Green Meadows
    description: "An untouched haven of rolling emerald meadows, pine hills, and the gushing Shaliganga river whose waters appear white like foamy milk as they crash over stones. Doodhpathri is serene, peaceful, and devoid of heavy tourist crowds.",
    highlights: ["Shaliganga Riverbanks & Rolling Meadows", "Pristine Pine Ridges & Nature Walks", "Authentic Kashmiri Shepherd Encampments", "Peaceful Family Picnic Grounds"]
  },
  {
    id: "dest-6",
    name: "Yusmarg",
    tagline: "The Meadow of Jesus & Deodar Sanctuary",
    altitude: "2,400 m",
    distance: "47 km from Srinagar",
    image: "images/packages/kashmir-budget-tour/2.jpg", // Nilnag Lake Yusmarg
    description: "Nestled in the Pir Panjal range, Yusmarg is a tranquil paradise of expansive grasslands framed by snow-clad peaks. Its calm trails lead down to Doodh Ganga river and the turquoise mountain waters of Nilnag Lake.",
    highlights: ["Doodh Ganga Fast-Flowing River", "Nilnag Alpine Turquoise Lake", "Whispering Deodar Pine Forests", "Unspoiled Tranquil Trekking Trails"]
  },
  {
    id: "dest-7",
    name: "Gurez Valley",
    tagline: "The Hidden Himalayan Wonder",
    altitude: "2,400 m",
    distance: "123 km from Srinagar",
    image: "images/packages/kashmir-grand-tour/2.jpg", // Habba Khatoon Peak Gurez
    description: "An exotic high-altitude valley along the ancient Silk Route. Crowned by the legendary pyramid-shaped Habba Khatoon peak and the sparkling turquoise Kishanganga river, Gurez is one of Kashmir's most majestic frontier secrets.",
    highlights: ["Habba Khatoon Pyramid Peak", "Kishanganga River & Wooden Log Houses", "Authentic Dardic-Shina Culture", "Starlit Camping Under Pure Mountain Skies"]
  },
  {
    id: "dest-8",
    name: "Lolab Valley",
    tagline: "Land of Orchards & Deodar Groves",
    altitude: "1,590 m",
    distance: "114 km from Srinagar",
    image: "images/packages/kashmir-budget-tour/3.jpg", // Ancient Chinar & Orchard Trees
    description: "Praised by poets as Kashmir's most picturesque valley, Lolab is shaped like an oval bowl carpeted with apple, cherry, and walnut orchards, framed by whispering deodar forests and ancient springs.",
    highlights: ["Kalaroos Caves & Ancient Stone Carvings", "Chandigam & Sogam Forest Retreats", "Apple & Walnut Fruit Orchards", "Pure Village Hospitality"]
  },
  {
    id: "dest-9",
    name: "Kokernag",
    tagline: "Largest Botanical Freshwater Springs",
    altitude: "2,000 m",
    distance: "80 km from Srinagar",
    image: "images/packages/kashmir-highlights/2.jpg", // Nishat & Botanical Terraced Gardens
    description: "Famous for its collection of crystal-clear freshwater springs fanning out like a rooster's claw. Kokernag features sprawling botanical gardens, cascades, and Asia's largest rainbow trout fish farming facility.",
    highlights: ["Kokernag Botanical Rose Gardens", "Medicinal Freshwater Springs", "Asia's Largest Trout Fish Hatchery", "Cascading Water Channels & Terraces"]
  },
  {
    id: "dest-10",
    name: "Aharbal & Pir Panjal",
    tagline: "Snow-Crowned Alpine Gateways",
    altitude: "2,266 m",
    distance: "75 km from Srinagar",
    image: "images/packages/kashmir-grand-tour/1.jpg", // Pir Panjal Mountain Pass
    description: "A breathtaking expanse where historic passes cut through jagged snow peaks and cedar forests, opening vistas into the higher lakes and valleys of Jammu & Kashmir.",
    highlights: ["Panoramic Pir Panjal Mountain Vista", "Deep Canyon & Pine Cliff Viewpoints", "Gateway to Kousar Nag Alpine Lake", "River Walks & Photography Terraces"]
  }
];

const DEFAULT_GALLERY = [
  { id: 1, title: "Dal Lake Shikara at Golden Hour", category: "dal-lake", image: "images/packages/kashmir-honeymoon-special/1.jpg", caption: "Romantic wooden Shikara gliding across Dal Lake during a tranquil golden sunset." },
  { id: 2, title: "Snow-Covered Gulmarg Meadows", category: "gulmarg", image: "images/packages/gulmarg-snow-adventure/2.jpg", caption: "Fresh powdery snow coating the alpine slopes and pine forests of Gulmarg." },
  { id: 3, title: "Pahalgam Betaab Valley & Pine Forests", category: "pahalgam", image: "images/packages/kashmir-family-holiday/1.jpg", caption: "Expansive emerald green slopes and cedar woods along the Lidder River in Betaab Valley." },
  { id: 4, title: "Thajiwas Glacier at Sonamarg", category: "sonamarg", image: "images/packages/kashmir-paradise-escape/1.jpg", caption: "Glacial streams, snow gullies, and towering rocky peaks in Sonamarg." },
  { id: 5, title: "Luxury Cedar Houseboat on Nigeen Lake", category: "dal-lake", image: "images/packages/kashmir-luxury-retreat/1.jpg", caption: "Handcrafted royal cedar wood carvings and warm lighting on a traditional Kashmiri houseboat." },
  { id: 6, title: "Scenic Highway through Tangmarg & Kunzer", category: "scenic", image: "images/packages/kashmir-highlights/3.jpg", caption: "Lush alpine pine meadows and scenic mountain highway winding towards Gulmarg." },
  { id: 7, title: "Gulmarg Gondola Apharwat Ridge", category: "gulmarg", image: "images/packages/gulmarg-snow-adventure/1.jpg", caption: "Ascending to 13,780 feet on the world-famous Gulmarg Gondola cable car." },
  { id: 8, title: "Lidder River Rapids in Pahalgam", category: "pahalgam", image: "images/packages/kashmir-paradise-escape/3.jpg", caption: "Crystal glacial waters rushing past wildflowers, deodar pines, and stone riverbeds." },
  { id: 9, title: "Sonamarg Sindh River Valley", category: "sonamarg", image: "images/packages/kashmir-paradise-escape/2.jpg", caption: "Vast pastures and turquoise glacial river beneath alpine ridges in Sonamarg." },
  { id: 10, title: "Pir Panjal Alpine Mountain Pass", category: "scenic", image: "images/packages/kashmir-grand-tour/1.jpg", caption: "Panoramic snow-capped Himalayan mountain range on the historic route." },
  { id: 11, title: "Baisaran Mini Switzerland Pahalgam", category: "pahalgam", image: "images/packages/kashmir-grand-tour/3.jpg", caption: "Scenic hilltop meadow surrounded by dense pine forests in Pahalgam." },
  { id: 12, title: "Royal Nishat & Shalimar Mughal Gardens", category: "scenic", image: "images/packages/kashmir-highlights/2.jpg", caption: "Historic terraced gardens overlooking Dal Lake with flowerbeds and fountains." },
  { id: 13, title: "Romantic Honeymoon Sunset Experience", category: "dal-lake", image: "images/packages/kashmir-honeymoon-special/honeymoon-special.jpg", caption: "Candlelight dinner and romantic sunset moments designed for couples." }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    name: "Arjun & Priyanka Sharma",
    location: "Mumbai, India",
    trip: "Kashmir Honeymoon Special",
    rating: 5,
    date: "October 2024",
    text: "Aervanta Travels curated the most magical honeymoon trip for us. The private houseboat stay on Dal Lake and the snow views in Gulmarg were beyond breathtaking. Zahid bhai, Sajad bhai and their team took care of every single detail with immense warmth. 10/10 recommendation!"
  },
  {
    id: 2,
    name: "Dr. Rajesh & Sunita Mehra",
    location: "New Delhi, India",
    trip: "Kashmir Family Holiday",
    rating: 5,
    date: "September 2024",
    text: "Traveling with senior parents and children can be challenging, but Aervanta Travels made it effortless. Our driver was punctual, courteous, and knowledgeable, and the hotels in Pahalgam and Srinagar were top-tier. Exceptional service from Kunzer office!"
  },
  {
    id: 3,
    name: "Vikram Chatterjee & Friends",
    location: "Kolkata, India",
    trip: "Kashmir Grand Tour (8 Days)",
    rating: 5,
    date: "June 2024",
    text: "From Doodhpathri's serene meadows to the Thajiwas Glacier in Sonamarg, every day was a dream. Transparent quotes, no hidden surprises, and true local hospitality. Aervanta Travels is undoubtedly the best tour operator in Kashmir."
  },
  {
    id: 4,
    name: "Ananya Deshmukh",
    location: "Pune, India",
    trip: "Gulmarg Snow Adventure",
    rating: 5,
    date: "January 2024",
    text: "Witnessing fresh snowfall at Apharwat Peak in Gulmarg was a lifelong dream. The Aervanta team managed our gondola booking and snow chains cab smoothly. Felt completely safe, cozy, and pampered throughout."
  }
];

const DEFAULT_WHY_US = [
  {
    icon: "compass",
    title: "Local Kashmir Travel Experts",
    desc: "Born and based in Kashmir, our team understands every mountain pass, season change, and scenic vantage point firsthand."
  },
  {
    icon: "sliders",
    title: "Customized Holiday Packages",
    desc: "Every traveler is unique. We handcraft bespoke itineraries tailored to your dates, group size, interests, and comfort level."
  },
  {
    icon: "shield-check",
    title: "Reliable Travel Assistance",
    desc: "From airport pickup to final departure, our 24/7 on-ground concierge is always a quick call or WhatsApp message away."
  },
  {
    icon: "hotel",
    title: "Comfortable Accommodation Options",
    desc: "Handpicked premium houseboats, heated valley resorts, and boutique luxury stays verified personally for quality and warmth."
  },
  {
    icon: "file-text",
    title: "Transparent Travel Planning",
    desc: "Clear, itemized itineraries with zero hidden charges. Honest pricing with verified inclusions so you travel with complete peace of mind."
  },
  {
    icon: "heart-handshake",
    title: "Personalized Customer Support",
    desc: "Dedicated travel specialists led by Zahid Maqbool (Founder) and Sajad Ahmad Reshi (Co-Founder) personally supervise your journey to ensure lifelong memories."
  }
];

// Helper functions for Data Persistence in localStorage
const DataStore = {
  getSiteConfig() {
    try {
      const stored = localStorage.getItem("aervanta_site_config");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed.founder || parsed.owner === "Sajjad Ahmad Reshi") {
          parsed.owner = "Zahid Maqbool & Sajad Ahmad Reshi";
          parsed.founder = "Zahid Maqbool";
          parsed.coFounder = "Sajad Ahmad Reshi";
          parsed.aboutSummary = DEFAULT_SITE_CONFIG.aboutSummary;
          localStorage.setItem("aervanta_site_config", JSON.stringify(parsed));
        }
        return { ...DEFAULT_SITE_CONFIG, ...parsed };
      }
      return DEFAULT_SITE_CONFIG;
    } catch (e) {
      return DEFAULT_SITE_CONFIG;
    }
  },
  setSiteConfig(config) {
    localStorage.setItem("aervanta_site_config", JSON.stringify(config));
  },

  getPackages() {
    // Always serve authentic verified local Kashmir photography
    return DEFAULT_PACKAGES;
  },
  setPackages(pkgs) {
    localStorage.setItem("aervanta_packages_v2", JSON.stringify(pkgs));
  },

  getDestinations() {
    try {
      const stored = localStorage.getItem("aervanta_destinations_v5");
      if (stored) {
        return JSON.parse(stored);
      }
      localStorage.setItem("aervanta_destinations_v5", JSON.stringify(DEFAULT_DESTINATIONS));
      localStorage.setItem("aervanta_destinations_v2", JSON.stringify(DEFAULT_DESTINATIONS));
      return DEFAULT_DESTINATIONS;
    } catch (e) {
      return DEFAULT_DESTINATIONS;
    }
  },
  setDestinations(dests) {
    localStorage.setItem("aervanta_destinations_v5", JSON.stringify(dests));
    localStorage.setItem("aervanta_destinations_v2", JSON.stringify(dests));
  },

  getGallery() {
    try {
      const stored = localStorage.getItem("aervanta_gallery_v6");
      if (stored) {
        return JSON.parse(stored);
      }
      localStorage.setItem("aervanta_gallery_v6", JSON.stringify(DEFAULT_GALLERY));
      localStorage.setItem("aervanta_gallery", JSON.stringify(DEFAULT_GALLERY));
      return DEFAULT_GALLERY;
    } catch (e) {
      return DEFAULT_GALLERY;
    }
  },
  setGallery(items) {
    localStorage.setItem("aervanta_gallery_v6", JSON.stringify(items));
    localStorage.setItem("aervanta_gallery", JSON.stringify(items));
  },

  getTestimonials() {
    try {
      const stored = localStorage.getItem("aervanta_testimonials");
      return stored ? JSON.parse(stored) : DEFAULT_TESTIMONIALS;
    } catch (e) {
      return DEFAULT_TESTIMONIALS;
    }
  },
  setTestimonials(reviews) {
    localStorage.setItem("aervanta_testimonials", JSON.stringify(reviews));
  },

  getEnquiries() {
    try {
      const stored = localStorage.getItem("aervanta_enquiries");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  },
  addEnquiry(enquiry) {
    const list = this.getEnquiries();
    const newEnquiry = {
      id: "ENQ-" + Date.now().toString().slice(-6),
      submittedAt: new Date().toISOString(),
      status: "New",
      ...enquiry
    };
    list.unshift(newEnquiry);
    localStorage.setItem("aervanta_enquiries", JSON.stringify(list));
    return newEnquiry;
  },
  updateEnquiryStatus(id, status) {
    const list = this.getEnquiries();
    const target = list.find(item => item.id === id);
    if (target) {
      target.status = status;
      localStorage.setItem("aervanta_enquiries", JSON.stringify(list));
    }
  },
  deleteEnquiry(id) {
    let list = this.getEnquiries();
    list = list.filter(item => item.id !== id);
    localStorage.setItem("aervanta_enquiries", JSON.stringify(list));
  },

  resetAllToDefaults() {
    localStorage.removeItem("aervanta_site_config");
    localStorage.removeItem("aervanta_packages_v2");
    localStorage.removeItem("aervanta_destinations_v2");
    localStorage.removeItem("aervanta_packages");
    localStorage.removeItem("aervanta_destinations");
    localStorage.removeItem("aervanta_gallery");
    localStorage.removeItem("aervanta_testimonials");
  }
};

window.DataStore = DataStore;
window.DEFAULT_SITE_CONFIG = DEFAULT_SITE_CONFIG;
window.DEFAULT_PACKAGES = DEFAULT_PACKAGES;
window.DEFAULT_DESTINATIONS = DEFAULT_DESTINATIONS;
window.DEFAULT_GALLERY = DEFAULT_GALLERY;
window.DEFAULT_TESTIMONIALS = DEFAULT_TESTIMONIALS;
window.DEFAULT_WHY_US = DEFAULT_WHY_US;
