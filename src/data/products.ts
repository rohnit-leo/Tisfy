import { Product } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "olaplex-no3",
    name: "Olaplex No. 3 Hair Perfector Bond Building Treatment",
    brand: "Olaplex",
    category: "haircare",
    subcategory: "Hair Treatments",
    price: 2950,
    originalPrice: 3250,
    rating: 4.9,
    reviewCount: 1420,
    inStock: true,
    stockCount: 48,
    isBestseller: true,
    isSalonExclusive: false,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The global cult-favorite weekly at-home hair treatment that relinks broken disulfide bonds caused by chemical, thermal, and mechanical damage. Restores soft texture, elasticity, and shine to damaged bleached, colored, or heat-styled hair.",
    benefits: [
      "Relinks broken disulfide bonds in the hair structure",
      "Reduces breakage and visibly strengthens hair",
      "Restores healthy appearance and original softness",
      "Safe for all hair types including color-treated and chemically processed"
    ],
    keyIngredients: [
      "Bis-Aminopropyl Diglycol Dimaleate (Patented Bond Building Molecule)",
      "Aloe Barbadensis Leaf Juice",
      "Jojoba Seed Oil"
    ],
    howToUse: [
      "Apply a generous amount from roots to ends on damp, towel-dried hair.",
      "Comb through once and leave on for a minimum of 10 minutes (longer for severe damage).",
      "Rinse thoroughly, then shampoo with Olaplex No.4 and condition with Olaplex No.5."
    ],
    hairOrSkinType: ["All Hair Types", "Bleached Hair", "Color-Treated", "Heat Damaged"],
    concernsSolved: ["Split Ends & Breakage", "Chemical Damage", "Dryness & Frizz", "Dullness"],
    variants: [
      { id: "v1", name: "100ml Standard Bottle", price: 2950, originalPrice: 3250, inStock: true },
      { id: "v2", name: "250ml Pro Value Pack", price: 5400, originalPrice: 6200, inStock: true }
    ],
    beforeAfterImages: {
      before: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80",
      after: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80",
      description: "Visible bond reconstruction after 3 weekly applications on bleached 3C curls."
    },
    reviewsList: [
      {
        id: "r1",
        userName: "Priya Sharma",
        rating: 5,
        date: "2026-07-15",
        comment: "Saved my bleached hair from severe snapping! I use it every Sunday night. Authentic imported stock from TISFY SHOP.",
        verifiedPro: true,
        userRole: "Senior Hair Stylist, Studio Unisex Salon"
      },
      {
        id: "r2",
        userName: "Ananya Roy",
        rating: 5,
        date: "2026-07-02",
        comment: "100% genuine Olaplex batch code verified. Incredible softness from first use.",
        verifiedPro: false,
        userRole: "Beauty Enthusiast"
      }
    ]
  },
  {
    id: "loreal-absolut-repair",
    name: "L'Oréal Professionnel Absolut Repair Molecular Shampoo",
    brand: "L'Oréal Professionnel",
    category: "haircare",
    subcategory: "Professional Shampoo",
    price: 1350,
    originalPrice: 1550,
    rating: 4.8,
    reviewCount: 890,
    inStock: true,
    stockCount: 62,
    isBestseller: true,
    isSalonExclusive: true,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
    description: "Patented professional shampoo formulated with Peptides Bonder + 5 Amino Acids. Rebuilds hair's molecular structure to repair 2 years of damage in one use.",
    benefits: [
      "Deeply cleanses while injecting amino acids into the core",
      "Provides +86% softness and extreme fluidity",
      "Sulfates-free, luxuriously creamy lather",
      "Restores elasticity and natural bounce"
    ],
    keyIngredients: [
      "Peptides Bonder Technology",
      "5 Essential Amino Acids (Glycine, Arginine, Glutamic Acid, Serine, Tyrosine)",
      "Lactic Acid"
    ],
    howToUse: [
      "Apply evenly to wet hair.",
      "Lather until a rich foam is obtained.",
      "Rinse thoroughly and follow with Absolut Repair Molecular Rinse-off Serum."
    ],
    hairOrSkinType: ["Damaged Hair", "Over-Processed", "Coarse", "Fine Damaged"],
    concernsSolved: ["Loss of Elasticity", "Hair Snapping", "Rough Cuticles"],
    variants: [
      { id: "v3", name: "300ml Bottle", price: 1350, originalPrice: 1550, inStock: true },
      { id: "v4", name: "1500ml Salon Backbar", price: 3850, originalPrice: 4400, inStock: true }
    ]
  },
  {
    id: "dyson-airwrap-multi-styler",
    name: "Dyson Airwrap Multi-Styler Complete Long (Ceramic Pink)",
    brand: "Dyson",
    category: "beauty-electronics",
    subcategory: "Professional Styling Electronics",
    price: 45900,
    originalPrice: 49900,
    rating: 4.95,
    reviewCount: 310,
    inStock: true,
    stockCount: 12,
    isBestseller: true,
    isSalonExclusive: false,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
    description: "Engineered for multiple hair types and longer hair lengths. Uses the aerodynamic Coanda effect to curl, shape, smooth, and hide flyaways with zero extreme heat damage.",
    benefits: [
      "Intelligent Heat Control measures airflow over 40 times a second",
      "Enhanced Coanda airflow attracts and self-wraps hair around barrel",
      "Includes 6 re-engineered attachments in luxury Prussian blue case",
      "Negative ions help reduce static in tropical Indian climate"
    ],
    keyIngredients: ["Digital V9 Motor", "Glass Bead Thermistor Temperature Sensor"],
    howToUse: [
      "Start with 80% dry damp hair.",
      "Select desired barrel size and set direction arrows toward face or outward.",
      "Hold barrel 10cm from hair ends; let Coanda airflow draw hair automatically."
    ],
    hairOrSkinType: ["All Hair Lengths", "Fine to Thick Hair", "Frizzy Hair"],
    concernsSolved: ["Heat Damage Prevention", "Difficult Styling", "Flyaways"],
    variants: [
      { id: "v5", name: "Ceramic Pink & Gold", price: 45900, originalPrice: 49900, inStock: true },
      { id: "v6", name: "Prussian Blue & Copper", price: 45900, originalPrice: 49900, inStock: true }
    ]
  },
  {
    id: "wella-fusion-mask",
    name: "Wella Professionals Fusion Intense Repair Hair Mask",
    brand: "Wella",
    category: "haircare",
    subcategory: "Hair Masks",
    price: 1250,
    originalPrice: 1400,
    rating: 4.85,
    reviewCount: 620,
    inStock: true,
    stockCount: 85,
    isBestseller: true,
    isSalonExclusive: true,
    isTrending: false,
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80",
    description: "Luxurious creamy mask designed to repair and protect against hair breakage and damage. Formulated with Silksteel Fusion technology, combining silk amino acids and micronized lipids.",
    benefits: [
      "Up to 95% more resilience against breakage",
      "Penetrates deep into the cortex to replenish amino acids",
      "Leaves hair velvety soft, manageable, and tangle-free"
    ],
    keyIngredients: ["Silk Amino Acids", "Micronized Lipids", "EDDS Antioxidant Technology"],
    howToUse: [
      "Apply to clean, damp hair after shampooing.",
      "Leave on for 5 minutes and rinse thoroughly."
    ],
    hairOrSkinType: ["Damaged", "Brittle", "Chemically Treated"],
    concernsSolved: ["Breakage", "Rough Texture", "Tangles"]
  },
  {
    id: "moroccanoil-treatment-oil",
    name: "Moroccanoil Treatment Original Argan Hair Oil",
    brand: "Moroccanoil",
    category: "haircare",
    subcategory: "Hair Serums",
    price: 3800,
    originalPrice: 4150,
    rating: 4.9,
    reviewCount: 2150,
    inStock: true,
    stockCount: 110,
    isBestseller: true,
    isSalonExclusive: false,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1608248597260-8f64e2920216?auto=format&fit=crop&w=800&q=80",
    description: "The pioneer of argan oil-infused hair care. Non-greasy leave-in styling serum that speeds up drying time, detangles, boosts shine by up to 118%, and restores smooth elasticity.",
    benefits: [
      "Infused with antioxidant-rich argan oil and shine-boosting vitamins",
      "Improves hair elasticity and smooths stubborn frizz instantly",
      "Signature Mediterranean fragrance loved by global hair artists"
    ],
    keyIngredients: ["Pure Cold-Pressed Argan Oil", "Linseed (Flax) Extract", "Vitamin E"],
    howToUse: [
      "Apply 1-2 pumps to clean, towel-dried hair from mid-lengths to ends.",
      "Blow-dry or let dry naturally. Can also be applied on dry hair to tame flyaways."
    ],
    hairOrSkinType: ["Normal to Thick Hair", "Dry & Frizzy Hair"],
    concernsSolved: ["Frizz", "Lack of Shine", "Blow-dry Speed"]
  },
  {
    id: "o3plus-bridal-facial-kit",
    name: "O3+ Bridal Facial Kit Oxygenating & Brightening Glow",
    brand: "O3+",
    category: "skincare",
    subcategory: "Facial Kits",
    price: 4850,
    originalPrice: 5200,
    rating: 4.9,
    reviewCount: 940,
    inStock: true,
    stockCount: 35,
    isBestseller: true,
    isSalonExclusive: true,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=800&q=80",
    description: "Dermatologically tested 10-step professional bridal treatment kit. Formulated with European oxygen therapy and botanical actives for instant glass skin glow and hyperpigmentation reduction.",
    benefits: [
      "10-step complete professional facial regimen in single-use hygienic pods",
      "Instant 5-tone skin brightening and cellular oxygenation",
      "Evens out stubborn pigmentation, sun spots, and dark patches"
    ],
    keyIngredients: ["Glycolic Acid", "Arbutin", "Vitamin C (L-Ascorbic Acid)", "Hyaluronic Acid"],
    howToUse: [
      "Follow step 1 to 10 sequentially as labeled in the professional kit.",
      "Ideal for pre-wedding, event preparation, or monthly luxury skin detox."
    ],
    hairOrSkinType: ["All Skin Types", "Dull Skin", "Pigmented Skin"],
    concernsSolved: ["Dullness", "Uneven Skin Tone", "Hyperpigmentation"]
  },
  {
    id: "cetaphil-gentle-cleanser",
    name: "Cetaphil Gentle Skin Cleanser (Dermatologist Formula)",
    brand: "Cetaphil",
    category: "skincare",
    subcategory: "Cleanser",
    price: 950,
    originalPrice: 1050,
    rating: 4.8,
    reviewCount: 3100,
    inStock: true,
    stockCount: 200,
    isBestseller: true,
    isSalonExclusive: false,
    isTrending: false,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    description: "Dermatologist-recommended non-foaming hydrating cleanser formulated with Niacinamide, Panthenol, and Glycerin to cleanse without stripping natural moisture barrier.",
    benefits: [
      "Defends against 5 signs of skin sensitivity (weak barrier, tightness, roughness, dryness, irritation)",
      "Hypoallergenic, fragrance-free, paraben-free formula",
      "Can be used with or without water"
    ],
    keyIngredients: ["Niacinamide (Vitamin B3)", "Panthenol (Pro-Vitamin B5)", "Hydrating Glycerin"],
    howToUse: [
      "Apply to skin and massage gently.",
      "Rinse thoroughly or wipe off gently with a soft tissue/cotton pad."
    ],
    hairOrSkinType: ["Sensitive Skin", "Dry to Normal Skin", "Eczema Prone"],
    concernsSolved: ["Sensitivity", "Skin Barrier Damage", "Dryness"]
  },
  {
    id: "ikonic-pro-straightener",
    name: "Ikonic Pro Titanium Hair Straightener (Rose Gold)",
    brand: "Ikonic",
    category: "beauty-electronics",
    subcategory: "Hair Straighteners",
    price: 4200,
    originalPrice: 4800,
    rating: 4.85,
    reviewCount: 480,
    inStock: true,
    stockCount: 40,
    isBestseller: false,
    isSalonExclusive: true,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    description: "Professional salon titanium floating plates straightener with digital temperature control up to 230°C. Ideal for Keratin treatments, smoothening, and sleek glass hair styling.",
    benefits: [
      "Ultra-smooth titanium plates glide effortlessly without snagging",
      "PTC heater reaches maximum heat in under 30 seconds",
      "Far-infrared heat seals hair cuticles for prolonged moisture protection"
    ],
    keyIngredients: ["Mirror Titanium Floating Plates", "360-degree Swivel Cord"],
    howToUse: [
      "Adjust temperature setting according to hair texture (180°C for fine, 230°C for thick/coarse).",
      "Pass slowly over 1-inch hair sections once or twice."
    ],
    hairOrSkinType: ["Coarse", "Curly", "Thick Indian Hair"],
    concernsSolved: ["Frizz", "Unruly Curls", "Professional Keratin Sealing"]
  },
  {
    id: "wahl-magic-clip-cordless",
    name: "Wahl Professional 5-Star Cordless Magic Clip Clipper",
    brand: "Wahl",
    category: "beauty-electronics",
    subcategory: "Professional Clippers",
    price: 9800,
    originalPrice: 11200,
    rating: 4.9,
    reviewCount: 780,
    inStock: true,
    stockCount: 25,
    isBestseller: true,
    isSalonExclusive: true,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
    description: "The ultimate barber-grade cordless clipper featuring staggered 2161 teeth Crunch Blade technology for seamless skin fades and precision hair cutting.",
    benefits: [
      "High-precision zero-overlap Crunch Blade creates crisp cutting sound",
      "Lithium-ion battery provides 90+ minutes run time with 2-hour charge",
      "Lightweight ergonomic design preferred by top celebrity barbers"
    ],
    keyIngredients: ["High Carbon Steel Staggered Tooth Blades"],
    howToUse: [
      "Adjust taper lever for zero-gapping or fade blending.",
      "Oil blades before every client haircut for smooth whisper-quiet operation."
    ],
    hairOrSkinType: ["Men's Grooming", "Barber Salons"],
    concernsSolved: ["Precision Fading", "Bulk Hair Removal"]
  },
  {
    id: "mac-studio-fix-fluid",
    name: "MAC Studio Fix Fluid SPF 15 Foundation (24Hr Wear)",
    brand: "MAC",
    category: "makeup",
    subcategory: "Face Makeup",
    price: 3600,
    originalPrice: 3900,
    rating: 4.88,
    reviewCount: 1890,
    inStock: true,
    stockCount: 90,
    isBestseller: true,
    isSalonExclusive: false,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    description: "Iconic oil-controlling modern matte liquid foundation with 24-hour buildable medium-to-full coverage and broad spectrum SPF 15 protection in 63 shade options.",
    benefits: [
      "Reduces appearance of pores and imperfections immediately",
      "Non-acnegenic, sweat and humidity resistant formula for Indian weather",
      "Controls excess shine for a smooth camera-ready finish"
    ],
    keyIngredients: ["Silica Mineral Powder", "Vitamin E Acetate", "Broad Spectrum SPF 15 Filters"],
    howToUse: [
      "Dispense onto back of hand and apply with MAC 170 Synthetic Slanted Brush.",
      "Blend outward from center of face."
    ],
    hairOrSkinType: ["Combination to Oily Skin", "All Skin Tones"],
    concernsSolved: ["Excess Oil", "Uneven Texture", "Blemishes"]
  },
  {
    id: "kerastase-elixir-ultime",
    name: "Kérastase Elixir Ultime L'Huile Originale Hair Oil",
    brand: "L'Oréal Professionnel",
    category: "haircare",
    subcategory: "Hair Serums",
    price: 3950,
    originalPrice: 4300,
    rating: 4.92,
    reviewCount: 540,
    inStock: true,
    stockCount: 30,
    isBestseller: true,
    isSalonExclusive: true,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    description: "Luxury leave-in hair oil powered by Marula Oil and Camellia Oil. Provides 48-hour intense shine, thermal heat protection up to 230°C, and instantly softens dull strands.",
    benefits: [
      "Leaves hair 6x shinier with long-lasting floral oriental fragrance",
      "Reduces split ends and tames high-humidity frizz for 96 hours",
      "Refillable glass bottle design"
    ],
    keyIngredients: ["French Camellia Oil", "Wild Marula Oil", "Argan & Maize Germ Oils"],
    howToUse: [
      "Dispense 1-2 pumps into palms.",
      "Apply to mid-lengths and ends before heat styling or as a dry finishing touch."
    ],
    hairOrSkinType: ["All Hair Types", "Dull & Lifeless Hair"],
    concernsSolved: ["Lack of Radiance", "Heat Damage", "Frizz"]
  },
  {
    id: "press-on-nails-french-chrome",
    name: "TISFY Luxe Press-On Nails Set (Glass French Chrome)",
    brand: "Vega",
    category: "press-on-nails",
    subcategory: "Nail Care",
    price: 899,
    originalPrice: 1299,
    rating: 4.75,
    reviewCount: 230,
    inStock: true,
    stockCount: 150,
    isBestseller: false,
    isSalonExclusive: false,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    description: "Reusable salon-quality 24-piece press-on nail kit featuring iridescent almond french chrome tips. Includes nail prep pads, cuticle pusher, mini file, and waterproof nail gel tabs.",
    benefits: [
      "Instant 10-minute salon manicured nails with zero salon waiting time",
      "Reusable up to 5 times without damaging natural nail beds",
      "Waterproof hold up to 2 weeks with professional nail glue"
    ],
    keyIngredients: ["Flexi-Fit ABS Polymer", "Non-Toxic Gel Coating"],
    howToUse: [
      "Clean natural nails with prep wipe and push cuticles gently.",
      "Select correct nail size, apply adhesive pad or nail glue, press firmly for 30 seconds."
    ],
    hairOrSkinType: ["All Nail Types", "Nail Art Enthusiasts"],
    concernsSolved: ["Short Nails", "Nail Damage", "Quick Manicure Needs"]
  },
  {
    id: "philips-pro-hair-dryer",
    name: "Philips MoistureProtect Sensor Hair Dryer 2200W",
    brand: "Philips",
    category: "beauty-electronics",
    subcategory: "Hair Dryers",
    price: 4995,
    originalPrice: 5695,
    rating: 4.82,
    reviewCount: 1120,
    inStock: true,
    stockCount: 50,
    isBestseller: false,
    isSalonExclusive: false,
    isTrending: false,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    description: "Infrared MoistureProtect sensor technology diagnoses your hair 4000 times per session and adapts temperature to preserve up to 85% natural hydration.",
    benefits: [
      "Ionic conditioning for frizz-free glossy blowouts",
      "2200W professional AC motor power for fast drying",
      "Cool Shot button to set hairstyles firmly"
    ],
    keyIngredients: ["MoistureProtect Infrared Sensor", "Ionic Care Emitter"],
    howToUse: [
      "Towel dry hair first.",
      "Turn on MoistureProtect mode and blow-dry keeping nozzle 15cm away from hair."
    ],
    hairOrSkinType: ["All Hair Types"],
    concernsSolved: ["Over-Drying", "Frizz", "Dullness"]
  },
  {
    id: "plum-niacinamide-serum",
    name: "Plum 10% Niacinamide Face Serum with Rice Water",
    brand: "Plum",
    category: "skincare",
    subcategory: "Serums",
    price: 649,
    originalPrice: 799,
    rating: 4.7,
    reviewCount: 2400,
    inStock: true,
    stockCount: 180,
    isBestseller: true,
    isSalonExclusive: false,
    isTrending: true,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight quick-absorbing serum infused with 10% pure Niacinamide and clarifying Japanese Rice Water to fade blemishes, minimize enlarged pores, and balance sebum.",
    benefits: [
      "Fades post-acne dark spots in 4 weeks",
      "Refines pore texture and regulates oiliness",
      "Fragrance-free, 100% vegan formula"
    ],
    keyIngredients: ["10% Pure Niacinamide", "Clarifying Rice Water", "Squalane"],
    howToUse: [
      "Pat 3-4 drops gently onto cleansed face and neck morning and night.",
      "Follow with a moisturizer and SPF during daytime."
    ],
    hairOrSkinType: ["Oily & Acne Prone", "Open Pores"],
    concernsSolved: ["Acne Marks", "Open Pores", "Excess Sebum"]
  },
  {
    id: "matrix-opti-care-shampoo",
    name: "Matrix Opti.Care Smooth Straight Professional Shampoo",
    brand: "Matrix",
    category: "haircare",
    subcategory: "Professional Shampoo",
    price: 495,
    originalPrice: 575,
    rating: 4.78,
    reviewCount: 3200,
    inStock: true,
    stockCount: 220,
    isBestseller: true,
    isSalonExclusive: true,
    isTrending: false,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
    description: "Dermatologically tested salon shampoo enriched with Shea Butter. Specially formulated to maintain and prolong chemically straightened, relaxed, or smoothened hair.",
    benefits: [
      "Tames unruly frizz and prevents split ends",
      "Keeps straight hair smooth for up to 72 hours",
      "Protects against humidity and static"
    ],
    keyIngredients: ["Pure Shea Butter", "Silk Proteins"],
    howToUse: [
      "Apply to wet scalp and massage thoroughly into lather.",
      "Rinse and follow with Matrix Opti.Care Conditioner."
    ],
    hairOrSkinType: ["Smoothened Hair", "Chemically Straightened"],
    concernsSolved: ["Frizz", "Split Ends", "Roughness"]
  }
];
