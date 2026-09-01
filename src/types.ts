export type ProductCategory =
  | "haircare"
  | "hair-styling"
  | "beauty-electronics"
  | "skincare"
  | "makeup"
  | "press-on-nails"
  | "salon-essentials"
  | "all";

export interface ProductVariant {
  id: string;
  name: string; // e.g., "250ml", "500ml", "Shade 01 Ivory"
  price: number;
  originalPrice: number;
  inStock: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPro: boolean;
  userRole?: string; // e.g. "Salon Owner", "Master Colorist", "Beauty Enthusiast"
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount?: number;
  isBestseller?: boolean;
  isSalonExclusive?: boolean;
  isTrending?: boolean;
  image: string;
  galleryImages?: string[];
  description: string;
  benefits: string[];
  keyIngredients: string[];
  howToUse: string[];
  hairOrSkinType: string[];
  concernsSolved: string[];
  variants?: ProductVariant[];
  beforeAfterImages?: {
    before: string;
    after: string;
    description: string;
  };
  reviewsList?: Review[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  country: string;
  authenticSeal: boolean;
  featuredProductCount: number;
}

export interface CartItem {
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  orderNotes?: string;
  customerType: "retail" | "salon_pro";
  gstNumber?: string;
  salonName?: string;
}

export interface IngredientInfo {
  id: string;
  name: string;
  scientificName: string;
  category: "Hair Bond Repair" | "Hydration" | "Exfoliating Acid" | "Nourishing Oil" | "Anti-Aging";
  safetyRating: "EWG 1 (Safest)" | "Dermatologist Approved" | "Trichologist Standard";
  description: string;
  benefits: string[];
  matchedProducts: string[]; // product IDs
}

export interface ConcernArticle {
  id: string;
  title: string;
  category: "hair" | "skin" | "salon";
  excerpt: string;
  content: string;
  image: string;
  readTime: string;
  author: string;
  date: string;
  recommendedProductIds: string[];
}

export interface RoutineStep {
  step: number;
  category: string;
  action: string;
  recommendedProduct: string;
  proTip: string;
}

export interface AIRoutineResult {
  diagnosis: string;
  primaryGoal: string;
  morningRoutine: RoutineStep[];
  nightRoutine: RoutineStep[];
  weeklySpecial: {
    treatment: string;
    frequency: string;
    proAdvice: string;
  };
  keyIngredientsToSeek: string[];
  ingredientsToAvoid: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl?: string;
  category?: string;
  linkedProductId?: string;
  linkedCategory?: string;
  active: boolean;
  order: number;
}

export interface BannerItem {
  id: string;
  name: string;
  imageUrl: string;
  section: "top_bar" | "hero" | "carousel" | "two_column" | "horizontal" | "promo";
  linkType?: "category" | "product" | "brand" | "custom";
  linkValue?: string;
  active: boolean;
  order: number;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  bannerImage?: string;
  productCount?: number;
  active: boolean;
  order: number;
}

export type PageView =
  | "home"
  | "shop"
  | "ai-routine"
  | "quiz"
  | "salon-pro"
  | "authenticity"
  | "ingredients"
  | "encyclopedia"
  | "journal"
  | "forms"
  | "contact"
  | "about"
  | "orders"
  | "brands"
  | "admin"
  | "history";

export interface Order {
  id: string;
  userId: string;
  customerDetails: CustomerDetails;
  items: CartItem[];
  totalAmount: number;
  status: "pending_payment" | "paid" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentMethod: "upi" | "cod";
  utrNumber?: string;
  upiIdPaid?: string;
  paymentTimestamp?: number;
  createdAt: number;
}

export interface SiteSettings {
  id: string;
  logoUrl: string;
  siteTitle: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  upiId: string;
  announcementText?: string;
  freeShippingThreshold?: number;
}
