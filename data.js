// BatoKhoj - Curated Nepal Destinations & Hidden Gems Dataset
// Each entry powers search, province/category filters, favourites, and budget estimation.

const PROVINCES = [
  "Koshi",
  "Madhesh",
  "Bagmati",
  "Gandaki",
  "Lumbini",
  "Karnali",
  "Sudurpashchim"
];

const CATEGORIES = [
  "Hidden Gems",
  "Local Attractions",
  "Heritage & Culture",
  "Treks & Nature",
  "Lakes & Peaks"
];

const PLACES = [
  {
    id: "sailung",
    name: "Sailung Thumka (100 Hills)",
    nepalName: "शैलुङ थुम्का",
    district: "Dolakha / Ramechhap",
    province: "Bagmati",
    category: "Hidden Gems",
    hiddenGem: true,
    elevation: "3,146 m",
    bestSeason: "Oct - Dec, Mar - May",
    dailyBudgetNpr: 2800,
    travelFromKtm: "5.5 hrs drive via Mude",
    rating: 4.9,
    theme: ["#1e3a5f", "#3b82f6", "#f59e0b"],
    motif: "hills",
    summary: "Rolling grassy knolls dotted with chortens and sweeping views from Langtang to Everest without heavy trekker crowds.",
    highlights: [
      "Sunrise panorama over 100 emerald hills and Himalayan ranges",
      "Sacred Sailungeshwor Mahadev cave and Buddhist stupas",
      "Quiet Tamang and Sherpa village homestays in Kalapani"
    ],
    localTip: "Stay overnight at Kalapani homestays for fresh yak butter tea and early morning ridge walks.",
    gettingThere: "Take a bus or jeep from Kathmandu to Mude, then continue along the scenic ridge road to Kalapani."
  },
  {
    id: "bandipur",
    name: "Bandipur Bazaar",
    nepalName: "बन्दीपुर",
    district: "Tanahun",
    province: "Gandaki",
    category: "Heritage & Culture",
    hiddenGem: false,
    elevation: "1,030 m",
    bestSeason: "Sep - May",
    dailyBudgetNpr: 3400,
    travelFromKtm: "4.5 hrs drive via Dumre",
    rating: 4.8,
    theme: ["#7c2d12", "#dc2626", "#fbbf24"],
    motif: "heritage",
    summary: "A vehicle-free Newari hilltop town with preserved timber architecture, slate-paved lanes, and views of the Annapurna massif.",
    highlights: [
      "Car-free cobblestone bazaar lined with carved wooden windows",
      "Tundikhel viewpoint overlooking Marshyangdi Valley and Manaslu",
      "Short hike to Siddha Gufa, one of Nepal's largest limestone caves"
    ],
    localTip: "Walk up to Thani Mai Temple 45 minutes before sunrise for mist filling the valley below.",
    gettingThere: "Stop at Dumre along the Prithvi Highway and take a 20-minute uphill taxi or local jeep."
  },
  {
    id: "rara-lake",
    name: "Rara Lake",
    nepalName: "रारा ताल",
    district: "Mugu",
    province: "Karnali",
    category: "Lakes & Peaks",
    hiddenGem: true,
    elevation: "2,990 m",
    bestSeason: "Apr - Jun, Sep - Nov",
    dailyBudgetNpr: 4500,
    travelFromKtm: "Flight to Talcha + 2.5 hr walk",
    rating: 5.0,
    theme: ["#0f172a", "#0284c7", "#38bdf8"],
    motif: "lake",
    summary: "Nepal's largest alpine freshwater lake, famous for deep sapphire waters that shift colour with the sky and pine-clad ridges.",
    highlights: [
      "Murma Top (3,630 m) viewpoint framing the entire lake and Chuchemara peak",
      "Wooden boat rides across crystal-clear alpine water",
      "Rare Himalayan wildlife inside Rara National Park"
    ],
    localTip: "Pack warm thermal layers even in spring; temperatures drop sharply after sunset near the lakeshore.",
    gettingThere: "Fly from Nepalgunj to Talcha Airport and walk through pine forest trails to the lakeside."
  },
  {
    id: "kanyam-ilam",
    name: "Kanyam & Shree Antu",
    nepalName: "कन्याम र श्रीअन्तु",
    district: "Ilam",
    province: "Koshi",
    category: "Treks & Nature",
    hiddenGem: false,
    elevation: "1,677 m",
    bestSeason: "Oct - Apr",
    dailyBudgetNpr: 2600,
    travelFromKtm: "Flight to Bhadrapur + 2.5 hr drive",
    rating: 4.7,
    theme: ["#064e3b", "#10b981", "#fde047"],
    motif: "tea",
    summary: "Velvet green tea terraces rolling across eastern hills, paired with sunrise viewpoints and warm Rai and Limbu hospitality.",
    highlights: [
      "First-light sunrise above the eastern hills at Antu Danda",
      "Tasting orthodox Ilam green and golden tea straight from family estates",
      "Serene boating and pine forests at Mai Pokhari wetland"
    ],
    localTip: "Try local churpi, tongba, and freshly picked Ilam orthodox tea at a community homestay in Shree Antu.",
    gettingThere: "Fly to Bhadrapur or drive via Bardibas-Sindhuli Highway up into the winding Ilam tea hills."
  },
  {
    id: "khaptad",
    name: "Khaptad National Park",
    nepalName: "खप्तड राष्ट्रिय निकुञ्ज",
    district: "Bajhang / Doti",
    province: "Sudurpashchim",
    category: "Hidden Gems",
    hiddenGem: true,
    elevation: "3,050 m",
    bestSeason: "Mar - May, Oct - Nov",
    dailyBudgetNpr: 3200,
    travelFromKtm: "Flight to Dhangadhi + drive to Jhigrana + trek",
    rating: 4.9,
    theme: ["#1e293b", "#059669", "#a3e635"],
    motif: "hills",
    summary: "High-altitude rolling meadows (patans) carpeted in wildflowers, sacred shrines, and tranquil oak and rhododendron forests.",
    highlights: [
      "22 expansive high-altitude patans (grasslands) blooming in spring",
      "Khaptad Baba Ashram and sacred Triveni confluence",
      "Unobstructed views of the Api and Saipal Himalayan ranges"
    ],
    localTip: "Carry your own snacks and basic cash; accommodation is simple and community-run inside the park.",
    gettingThere: "Travel from Dhangadhi to Silgadhi/Jhigrana, then trek 5-6 hours uphill to the Khaptad plateau."
  },
  {
    id: "janaki-mandir",
    name: "Janaki Mandir & Dhanushadham",
    nepalName: "जानकी मन्दिर",
    district: "Dhanusha",
    province: "Madhesh",
    category: "Heritage & Culture",
    hiddenGem: false,
    elevation: "74 m",
    bestSeason: "Oct - Mar",
    dailyBudgetNpr: 2400,
    travelFromKtm: "25 min flight to Janakpur or 6 hr drive",
    rating: 4.7,
    theme: ["#9a3412", "#f97316", "#fde68a"],
    motif: "heritage",
    summary: "Marble Mughal-Rajput palace temple in the heart of Mithila, surrounded by sacred ponds, vivid Mithila art, and evening aarti.",
    highlights: [
      "White-and-gold domes of Janaki Mandir glowing during evening aarti",
      "Sacred Ganga Sagar pond and vibrant Mithila folk painting workshops",
      "Day trip to Dhanushadham sacred forest and fossilized bow site"
    ],
    localTip: "Visit the Mithila Women's Art Centre in Kuwa village to see traditional hand-painted art on handmade paper.",
    gettingThere: "Direct domestic flights from Kathmandu to Janakpur or scenic drive via BP Highway."
  },
  {
    id: "tansen-palpa",
    name: "Tansen & Rani Mahal",
    nepalName: "तानसेन र रानी महल",
    district: "Palpa",
    province: "Lumbini",
    category: "Local Attractions",
    hiddenGem: true,
    elevation: "1,350 m",
    bestSeason: "Sep - May",
    dailyBudgetNpr: 2500,
    travelFromKtm: "7 hrs drive or 4 hrs from Pokhara",
    rating: 4.8,
    theme: ["#4c1d95", "#9333ea", "#fb7185"],
    motif: "heritage",
    summary: "Steep hill town famed for handcrafted Dhaka textiles, brassware, and a riverside white palace tucked beside the Kali Gandaki.",
    highlights: [
      "Rani Mahal ('Taj Mahal of Nepal') perched on a cliff over Kali Gandaki",
      "Shreenagar Hill viewpoint overlooking Dhaulagiri and Annapurna",
      "Historic Dhaka weaving workshops and Tansen Durbar Square"
    ],
    localTip: "Pick up authentic hand-loomed Palpali Dhaka topi or shawl and sample Palpali batuk and chukauni.",
    gettingThere: "Drive south from Pokhara along the Siddhartha Highway; take a local jeep down to Rani Mahal."
  },
  {
    id: "upper-mustang",
    name: "Lo Manthang & Chhoser Caves",
    nepalName: "लोमान्थाङ",
    district: "Mustang",
    province: "Gandaki",
    category: "Heritage & Culture",
    hiddenGem: false,
    elevation: "3,840 m",
    bestSeason: "Apr - Nov",
    dailyBudgetNpr: 5800,
    travelFromKtm: "Pokhara -> Jomsom -> 4WD jeep north",
    rating: 4.9,
    theme: ["#78350f", "#d97706", "#fef08a"],
    motif: "canyon",
    summary: "An ancient walled Tibetan-influenced kingdom framed by ochre canyons, wind-carved sky caves, and centuries-old monasteries.",
    highlights: [
      "15th-century walled town of Lo Manthang and Thubchen Gompa",
      "Multi-storey Jhong Cave dwellings carved into sheer cliff faces",
      "Red-ochre wind canyons at Dhakmar and Ghar Gompa"
    ],
    localTip: "Arrange your Upper Mustang restricted-area permit through a registered trekking agency before leaving Pokhara.",
    gettingThere: "Fly or drive from Pokhara to Jomsom, then continue north via Kagbeni by jeep or trekking trail."
  },
  {
    id: "phoksundo",
    name: "Shey Phoksundo Lake",
    nepalName: "फोक्सुण्डो ताल",
    district: "Dolpa",
    province: "Karnali",
    category: "Lakes & Peaks",
    hiddenGem: true,
    elevation: "3,611 m",
    bestSeason: "May - Oct",
    dailyBudgetNpr: 5200,
    travelFromKtm: "Flight to Juphal + 3-day trek",
    rating: 5.0,
    theme: ["#0c4a6e", "#06b6d4", "#a5f3fc"],
    motif: "lake",
    summary: "Dramatic turquoise lake ringed by vertical cliffs in Lower Dolpa, beside the ancient Bon monastery village of Ringmo.",
    highlights: [
      "Uncanny opaque-turquoise water framed by Kanjiroba Himal",
      "900-year-old Tshowa Bon Monastery overlooking the shoreline",
      "Dramatic 167 m Phoksundo Waterfall just below Ringmo"
    ],
    localTip: "Acclimatize steadily on the trek up from Suligad and respect local Bon monastery clockwise/counter-clockwise customs.",
    gettingThere: "Fly from Nepalgunj to Juphal and follow the Suligad river valley trail for 2-3 days."
  },
  {
    id: "panauti-namobuddha",
    name: "Panauti & Namobuddha Trail",
    nepalName: "पनौती र नमोबुद्ध",
    district: "Kavrepalanchok",
    province: "Bagmati",
    category: "Local Attractions",
    hiddenGem: true,
    elevation: "1,750 m",
    bestSeason: "Year-round (best Sep - May)",
    dailyBudgetNpr: 2200,
    travelFromKtm: "1.5 hrs drive from Kathmandu",
    rating: 4.7,
    theme: ["#7f1d1d", "#e11d48", "#fcd34d"],
    motif: "hills",
    summary: "A peaceful day escape linking a 13th-century riverside Newari heritage town with a hilltop monastery ridge.",
    highlights: [
      "Indreshwor Mahadev temple at the sacred Triveni river confluence",
      "Ridge walk through terraced mustard fields and pine woods",
      "Thrangu Tashi Yangtse Monastery chanting and mountain views"
    ],
    localTip: "Start early in Panauti for local Newari breakfast (bara & yomari) and hike the 3.5-hour ridge trail up to Namobuddha.",
    gettingThere: "Take a public bus from Ratnapark/Koteshwor straight to Panauti or Dhulikhel."
  },
  {
    id: "lumbini-garden",
    name: "Lumbini Sacred Garden & Tilaurakot",
    nepalName: "लुम्बिनी र तिलौराकोट",
    district: "Rupandehi / Kapilvastu",
    province: "Lumbini",
    category: "Heritage & Culture",
    hiddenGem: false,
    elevation: "150 m",
    bestSeason: "Oct - Mar",
    dailyBudgetNpr: 2900,
    travelFromKtm: "35 min flight to Bhairahawa",
    rating: 4.8,
    theme: ["#1e3a8a", "#2563eb", "#fde047"],
    motif: "heritage",
    summary: "UNESCO World Heritage birthplace of Siddhartha Gautama, set inside tranquil monastic gardens and nearby ancient Sakya ruins.",
    highlights: [
      "Maya Devi Temple, Ashoka Pillar, and serene Pushkarini pond",
      "International monastic zone best explored by rented bicycle",
      "Peaceful archaeological ruins of ancient Kapilvastu at Tilaurakot"
    ],
    localTip: "Rent a bicycle at Gate 5 early morning to beat the midday warmth and visit Tilaurakot in the late afternoon.",
    gettingThere: "Fly into Gautam Buddha International Airport (Bhairahawa) and take a 30-minute shuttle to Lumbini."
  },
  {
    id: "tsho-rolpa",
    name: "Tsho Rolpa Glacial Lake",
    nepalName: "छो रोल्पा ताल",
    district: "Dolakha",
    province: "Bagmati",
    category: "Treks & Nature",
    hiddenGem: true,
    elevation: "4,580 m",
    bestSeason: "Apr - Jun, Sep - Nov",
    dailyBudgetNpr: 3600,
    travelFromKtm: "Drive to Gonggar + 4-day trek",
    rating: 4.9,
    theme: ["#172554", "#1d4ed8", "#93c5fd"],
    motif: "lake",
    summary: "A dramatic high-Himalayan glacial lake deep in the Rolwaling Valley, framed by towering ice walls and Sherpa stone villages.",
    highlights: [
      "Wildflower-lined Rolwaling river gorge and Beding Sherpa village",
      "Glacial moraine amphitheatre surrounding Tsho Rolpa at 4,580 m",
      "Panoramic views of Gauri Shankar (7,134 m) along the valley"
    ],
    localTip: "Spend an extra rest day in Beding (3,700 m) or Na Gaon (4,180 m) to acclimatize comfortably before reaching the lake.",
    gettingThere: "Take a bus/jeep from Kathmandu to Gonggar Khola via Charikot and begin trekking into Rolwaling."
  }
];

const PACKING_DEFAULTS = [
  "National ID / Passport & permit copies",
  "Reusable water bottle & purification tablets",
  "Layered windproof jacket & sun hat",
  "Power bank & offline maps downloaded",
  "Cash in NPR (small denominations for rural homestays)",
  "Basic first-aid & altitude/motion kit"
];
