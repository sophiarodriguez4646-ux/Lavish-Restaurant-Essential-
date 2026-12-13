export interface DishItem {
  id: string;
  title: string;
  price: number;
  category: 'Tasting' | 'Hearth' | 'Sea' | 'Cellar';
  description: string;
  tastingNotes: string;
  pairing: string;
  dietaryTag: 'signature' | 'seafood' | 'vegetarian' | 'sweet' | 'spicy';
  image: string;
  imageCropClass?: string;
  rating?: number;
}

export interface SpecialShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  courseMeta: string;
  price: number;
  pairing: string;
  image: string;
  alignment: 'image-right' | 'image-left';
}

export interface ServiceItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capacity: string;
  rateNote: string;
}

export interface AmbienceItem {
  id: string;
  title: string;
  caption: string;
  lightingMood: string;
  seating: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  occasion: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brandName: 'Maison Élaré Studio',
  shortMark: 'MAISON ÉLARÉ',
  founder: 'Amelia Laurent',
  founderTitle: 'Founder & Culinary Director',
  email: 'hello@maisonelare.example',
  phone: '+1 (202) 555-0147',
  address: '128 Willow Avenue, Suite 204, Brooklyn, New York, NY 11201, USA',
  businessHours: 'Monday–Friday, 9 AM–6 PM',
  serviceHours: 'Evening Tasting Seatings: Wednesday–Sunday, 6:00 PM & 8:45 PM',
};

export const HERO_DISH_IMAGE = '/src/assets/images/hero_prime_ribeye_1797063181251.jpg';

export const FEATURED_MENU_DISHES: DishItem[] = [
  {
    id: 'saffron-scallops',
    title: 'Pan-Seared Diver Scallops with Saffron Risotto',
    price: 38,
    category: 'Sea',
    description:
      'Caramelized Atlantic sea scallops over aged Carnaroli rice steeped in Kashmiri saffron, Meyer lemon butter, and crisp chive blossoms.',
    tastingNotes:
      'Delicate oceanic sweetness balanced against toasted marrow depth and bright citrus zest. Finished tableside with cold-pressed olive oil.',
    pairing: '2020 Domaine Pattes Loup Chablis 1er Cru',
    dietaryTag: 'seafood',
    image: '/src/assets/images/dish_saffron_scallops_1797063181119.jpg',
  },
  {
    id: 'truffle-tagliatelle',
    title: 'Black Truffle & Wild Chanterelle Tagliatelle',
    price: 32,
    category: 'Tasting',
    description:
      'Hand-cut egg yolk ribbons folded with roasted foraged mushrooms, cultured Normandy butter, and shaved Périgord black truffle.',
    tastingNotes:
      'Silky al dente pasta infused with toasted thyme, earthy woodland aromatics, and 36-month aged Parmigiano-Reggiano emulsion.',
    pairing: '2018 Domaine Dujac Morey-Saint-Denis',
    dietaryTag: 'vegetarian',
    image: '/src/assets/images/dish_truffle_tagliatelle_1797063181543.jpg',
    imageCropClass: 'scale-[1.24] object-[34%_52%]',
  },
  {
    id: 'braised-lamb-shank',
    title: 'Hearth-Braised Lamb Shank with Herb Polenta',
    price: 44,
    category: 'Hearth',
    description:
      'Twelve-hour red wine braised Colorado lamb over stone-ground heirloom polenta, caramelized shallots, and charred rosemary jus.',
    tastingNotes:
      'Fork-tender meat glazed in reduced Syrah bone marrow jus, grounded by velvety sweet corn polenta and fresh mountain thyme.',
    pairing: '2017 Côte-Rôtie Jamet, Rhône Valley',
    dietaryTag: 'signature',
    image: '/src/assets/images/dish_braised_lamb_1797063183725.jpg',
  },
];

export const CHEFS_SPECIALS: SpecialShowcaseItem[] = [
  {
    id: 'grand-maritime-tier',
    title: 'The Grand Maritime Tier',
    subtitle: 'Atlantic Coastline Harvest',
    description:
      'Three tiered chilled stoneware vessels presenting poached Maine lobster tail, wild royal prawns, briny Island oysters, and Osetra caviar service over botanical ice mist.',
    courseMeta: 'Served for Two · Cold-Smoked Citrus Mignonette & Warm Brioche',
    price: 145,
    pairing: 'Billecart-Salmon Cuvée Nicolas François',
    image: '/src/assets/images/special_seafood_tower_1797063182507.jpg',
    alignment: 'image-right',
  },
  {
    id: 'hearth-cote-de-boeuf',
    title: '45-Day Dry-Aged Côte de Boeuf',
    subtitle: "Amelia Laurent's Tableside Fire Service",
    description:
      'Whole bone-in prime ribeye seared over aged white oak embers, rested in cultured rosemary butter and carved tableside with black garlic marrow jus and flaky sea salt.',
    courseMeta: 'Shared Main · Bone Marrow Jus & Roasted Garlic',
    price: 168,
    pairing: '2016 Château Léoville Barton, Saint-Julien',
    image: '/src/assets/images/special_cote_de_boeuf_1797064003926.jpg',
    alignment: 'image-left',
  },
];

export const POPULAR_DISHES: DishItem[] = [
  {
    id: 'wagyu-brioche-sliders',
    title: 'A5 Wagyu Brioche Sliders',
    price: 36,
    category: 'Hearth',
    description:
      'Seared Miyazaki striploin over toasted house milk-brioche with aged Comté, caramelized shallot jam, and smoked black pepper aioli.',
    tastingNotes: 'Rich marbled beef offset by tangy house mustard pickle and caramelized onion.',
    pairing: '2019 Barolo Monvigliero, Piedmont',
    dietaryTag: 'spicy',
    image: '/src/assets/images/popular_wagyu_sliders_1797064004181.jpg',
    rating: 5,
  },
  {
    id: 'lobster-comte-gratin',
    title: 'Maine Lobster & Comté Gratin',
    price: 34,
    category: 'Sea',
    description:
      'Butter-poached knuckle and claw meat folded into aged Gruyère and Comté mornay, finished with toasted herb sourdough crumb.',
    tastingNotes: 'Velvety alpine cheese crust giving way to sweet butter-basted lobster and tarragon.',
    pairing: '2021 Meursault Les Narvaux',
    dietaryTag: 'seafood',
    image: '/src/assets/images/popular_lobster_gratin_1797064005300.jpg',
    rating: 5,
  },
  {
    id: 'beet-chevre-salad',
    title: 'Charred Heirloom Beet & Chèvre',
    price: 26,
    category: 'Tasting',
    description:
      'Ember-roasted ruby and golden beets paired with whipped Hudson Valley goat cheese, toasted pistachios, and aged Pedro Ximénez glaze.',
    tastingNotes: 'Earthy caramelized root sweetness brightened by tangy chèvre and wildflower honey.',
    pairing: '2022 Sancerre Les Monts Damnés',
    dietaryTag: 'vegetarian',
    image: '/src/assets/images/popular_beet_chevre_1797064005310.jpg',
    rating: 5,
  },
  {
    id: 'valrhona-lava-fondant',
    title: 'Warm 70% Valrhona Fondant',
    price: 24,
    category: 'Cellar',
    description:
      'Baked-to-order Guanaja dark chocolate cake with a molten roasted hazelnut praline core, Maldon salt, and Madagascar vanilla crème.',
    tastingNotes: 'Bittersweet single-origin cacao balanced by cool Madagascar bean chantilly.',
    pairing: '20-Year Tawny Port, Niepoort',
    dietaryTag: 'sweet',
    image: '/src/assets/images/popular_valrhona_fondant_1797064006350.jpg',
    rating: 5,
  },
];

export const CULINARY_SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Seasonal Tasting Salon',
    subtitle: 'Eight-Course Open-Fire Progression',
    description:
      'Our flagship evening experience in Brooklyn Heights. Eight evolving plates sourced from Hudson Valley micro-farms and North Atlantic day-boats, paced over two unhurried hours.',
    capacity: '2–6 Guests per Table',
    rateNote: '$165 per guest · Optional Sommelier Flight +$95',
  },
  {
    index: '02',
    title: "Amelia Laurent's Chef's Counter",
    subtitle: 'Intimate Hearthside Studio Seating',
    description:
      'Seated directly beside the white-oak hearth and plating pass. Guests converse directly with Amelia Laurent and her pastry lead while tasting unreleased test-kitchen courses.',
    capacity: '4–8 Guests Private Counter',
    rateNote: '$225 per guest · Curated Reserve Cellar Included',
  },
  {
    index: '03',
    title: 'Private Studio Buyouts & Galas',
    subtitle: 'Bespoke Culinary Direction',
    description:
      'Full architectural exclusivity of Maison Élaré Studio for executive dinners, gallery previews, and milestone celebrations with custom printed menus and floral styling.',
    capacity: '12–34 Seated · 48 Standing',
    rateNote: 'Custom Proposal · Dedicated Studio Concierge',
  },
  {
    index: '04',
    title: 'Off-Site Estate & Atelier Catering',
    subtitle: 'White-Glove Mobile Kitchen',
    description:
      'Our brigade brings bespoke stoneware, sommelier service, and live fire finishing to private townhouses, architectural lofts, and cultural institutions across New York.',
    capacity: '15–80 Guests',
    rateNote: 'Inquiries Monday–Friday, 9 AM–6 PM',
  },
];

export const AMBIENCE_GALLERY: AmbienceItem[] = [
  {
    id: 'velvet-salon',
    title: 'The Velvet Main Salon',
    caption: 'Deep oxblood velvet banquettes, fluted brass sconces, and dark walnut acoustic paneling.',
    lightingMood: 'Warm Candlelight · 2200K Brass Sconces',
    seating: '24 Intimate Covers',
    image: '/src/assets/images/ambience_candlelit_salon_1797063182887.jpg',
  },
  {
    id: 'cellar-wine-cocktails',
    title: 'Cellar Pour & Botanical Lounge',
    caption: 'Tableside vintage red wine service, lush candlelit florals, and smoked craft apéritifs on dark marble.',
    lightingMood: 'Amber Candlelight · Smoked Glassware',
    seating: 'Sommelier Reserve Lounge',
    image: '/src/assets/images/ambience_wine_cocktails_1797064005448.jpg',
  },
  {
    id: 'hearth-counter',
    title: 'The White-Oak Hearth Counter',
    caption: 'Eight walnut chef-counter seats overlooking the open white-oak embers, copper pass, and final dish plating.',
    lightingMood: 'Live Ember Hearth · Brushed Brass Pass',
    seating: '8 Hearthside Seats',
    image: '/src/assets/images/ambience_chefs_hearth_counter_1797064322708.jpg',
  },
  {
    id: 'willow-conservatory',
    title: 'The Willow Conservatory Table',
    caption: 'Steel-framed arched glass garden pavilion dressed in crisp ivory linen, tall beeswax tapers, and seasonal florals.',
    lightingMood: 'Twilight Courtyard · Beeswax Tapers',
    seating: 'Up to 14 Private Guests',
    image: '/src/assets/images/ambience_willow_conservatory_1797064322320.jpg',
  },
  {
    id: 'private-tasting-vault',
    title: 'The Private Sommelier Vault',
    caption: 'Subterranean stone and walnut cellar room housing 340 old-world vintages around a monolithic oak tasting table.',
    lightingMood: 'Subdued Cellar Brass · Backlit Racks',
    seating: '10 Cellar Tasting Seats',
    image: '/src/assets/images/ambience_private_tasting_vault_1797064323013.jpg',
  },
];

export const GUEST_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'claire-whitman',
    name: 'Claire Whitman',
    initials: 'CW',
    role: 'Managing Partner, Whitman Architecture',
    occasion: 'Private Studio Dinner · 16 Guests',
    quote:
      'Amelia Laurent orchestrated a twelve-person architectural partner dinner that still defines our standard for Brooklyn hospitality. Every course arrived with quiet precision and unforgettable wood-fired depth.',
    rating: 5,
  },
  {
    id: 'henrik-solberg',
    name: 'Henrik Solberg',
    initials: 'HS',
    role: 'Art Collector & Patron',
    occasion: 'Seasonal Tasting Salon',
    quote:
      'From the saffron diver scallops to the candlelit oxblood banquettes, Maison Élaré Studio balances theatrical plating with genuine warmth. The cellar pairings elevated every bite effortlessly.',
    rating: 5,
  },
  {
    id: 'nadia-benali',
    name: 'Nadia Benali',
    initials: 'NB',
    role: 'Editorial Director, Atelier Press',
    occasion: "Chef's Counter Experience",
    quote:
      'Dining at the hearth counter felt like watching a quiet symphony. Watching the dry-aged Côte de Boeuf carved tableside with rosemary jus was the culinary highlight of our year in New York.',
    rating: 5,
  },
];

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'dietary-accommodations',
    question: 'Can Maison Élaré Studio accommodate vegetarian, pescatarian, or gluten-free tasting menus?',
    answer:
      'Yes. With at least 48 hours notice in your reservation inquiry, Amelia Laurent and our kitchen team craft tailored seasonal substitutions that preserve the structure and pacing of the full tasting menu.',
  },
  {
    id: 'studio-hours-inquiries',
    question: 'When does the Brooklyn studio concierge respond to private event and reservation inquiries?',
    answer:
      'Our studio office and concierge desk operates Monday–Friday, 9 AM–6 PM. All reservation requests and private dining proposals submitted online receive a personal confirmation within one business day.',
  },
  {
    id: 'private-buyouts',
    question: 'What is the capacity for full studio buyouts and private dining tables?',
    answer:
      'Our Willow Conservatory private table hosts up to 14 guests, while a full buyout of Maison Élaré Studio accommodates up to 34 guests for a seated tasting dinner or 48 guests for an architectural cocktail reception.',
  },
  {
    id: 'dress-code',
    question: 'Is there a recommended dress code for evening tasting seatings?',
    answer:
      'We encourage smart evening or cocktail attire to complement the candlelit atmosphere of the salon. Tailored jackets, evening knitwear, and classic silhouettes feel right at home.',
  },
];
