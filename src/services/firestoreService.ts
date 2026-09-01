import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  getDocs,
  writeBatch,
  query,
  where
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { Product, Brand, CategoryItem, BannerItem, VideoItem, SiteSettings, Order } from "../types";
import { PRODUCTS as initialProducts } from "../data/products";
import { BRANDS as initialBrands } from "../data/brands";
import { deleteVideoFile } from "../lib/indexedDbStorage";

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  id: "general",
  logoUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG",
  siteTitle: "TISFY SHOP",
  tagline: "Professional Salon & Beauty Marketplace",
  phone: "+91 6363250118",
  whatsappNumber: "+91 6363250118",
  email: "info@tisfyshop.com",
  address: "301 R.K Plaza, Basement Shop B-1, Old Tharagupet, Bengaluru – 560053",
  upiId: "6363250118@ybl",
  announcementText: "Free Shipping on all professional orders above ₹999 across India!",
  freeShippingThreshold: 999
};

// Initial Categories
export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: "haircare",
    name: "Haircare",
    slug: "haircare",
    description: "Professional shampoos, bond repair masks, serums & treatments.",
    coverImage: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=600&q=80",
    bannerImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    active: true,
    order: 1
  },
  {
    id: "hair-styling",
    name: "Hair Styling",
    slug: "hair-styling",
    description: "Mousse, heat protectants, hairsprays & shine wax.",
    coverImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    active: true,
    order: 2
  },
  {
    id: "beauty-electronics",
    name: "Beauty Electronics",
    slug: "beauty-electronics",
    description: "Ionic hairdryers, titanium straighteners, hot air brushes & trimmers.",
    coverImage: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=600&q=80",
    active: true,
    order: 3
  },
  {
    id: "skincare",
    name: "Skincare",
    slug: "skincare",
    description: "Dermatologist approved cleansers, serums, sunscreens & masks.",
    coverImage: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    active: true,
    order: 4
  },
  {
    id: "makeup",
    name: "Makeup",
    slug: "makeup",
    description: "High-definition foundations, eyeshadow palettes, lip colors & brushes.",
    coverImage: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    active: true,
    order: 5
  },
  {
    id: "press-on-nails",
    name: "Press-on Nails",
    slug: "press-on-nails",
    description: "Salon-grade reusable gel nails, adhesive tabs & cuticle oils.",
    coverImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
    active: true,
    order: 6
  },
  {
    id: "salon-essentials",
    name: "Salon Essentials",
    slug: "salon-essentials",
    description: "Professional capes, color mixing bowls, foils & sanitizers.",
    coverImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80",
    active: true,
    order: 7
  }
];

// Initial Banners
export const INITIAL_BANNERS: BannerItem[] = [
  {
    id: "top_bar_1",
    name: "Top Banner - Bioderma Cleanse",
    imageUrl: "https://dmqvyrsbaszmina8.public.blob.vercel-storage.com/WhatsApp%20Image%202026-07-31%20at%2011.52.38%20PM%20%281%29.jpeg",
    section: "top_bar",
    linkType: "category",
    linkValue: "skincare",
    active: true,
    order: 1
  },
  {
    id: "top_bar_2",
    name: "Top Banner - P.Louise Eyeshadow Palette",
    imageUrl: "https://dmqvyrsbaszmina8.public.blob.vercel-storage.com/WhatsApp%20Image%202026-07-31%20at%2011.58.59%20PM%20%281%29.jpeg",
    section: "top_bar",
    linkType: "category",
    linkValue: "makeup",
    active: true,
    order: 2
  },
  {
    id: "carousel_1",
    name: "Carousel Banner - Salon Hair Treatment",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.15%20PM%20%281%29.jpeg",
    section: "carousel",
    linkType: "category",
    linkValue: "haircare",
    active: true,
    order: 1
  },
  {
    id: "carousel_2",
    name: "Carousel Banner - Luxury Hair Styling",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.15%20PM.jpeg",
    section: "carousel",
    linkType: "category",
    linkValue: "hair-styling",
    active: true,
    order: 2
  },
  {
    id: "two_col_1",
    name: "Offer Banner - Professional Styling Tools",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.16%20PM%20%281%29.jpeg",
    section: "two_column",
    linkType: "category",
    linkValue: "beauty-electronics",
    active: true,
    order: 1
  },
  {
    id: "two_col_2",
    name: "Offer Banner - Spa Essentials",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.16%20PM%20%282%29.jpeg",
    section: "two_column",
    linkType: "category",
    linkValue: "salon-essentials",
    active: true,
    order: 2
  },
  {
    id: "two_col_3",
    name: "Offer Banner - Organic Scalp Care",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.16%20PM.jpeg",
    section: "two_column",
    linkType: "category",
    linkValue: "haircare",
    active: true,
    order: 3
  },
  {
    id: "two_col_4",
    name: "Offer Banner - Velvet Lip Collection",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.17%20PM.jpeg",
    section: "two_column",
    linkType: "category",
    linkValue: "makeup",
    active: true,
    order: 4
  },
  {
    id: "horiz_1",
    name: "Horizontal Banner - Summer Glow Sale",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.14%20PM%20%281%29.jpeg",
    section: "horizontal",
    linkType: "category",
    linkValue: "skincare",
    active: true,
    order: 1
  },
  {
    id: "horiz_2",
    name: "Horizontal Banner - Professional Hair Combo",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.14%20PM.jpeg",
    section: "horizontal",
    linkType: "category",
    linkValue: "haircare",
    active: true,
    order: 2
  },
  {
    id: "horiz_3",
    name: "Horizontal Banner - Special Discount Campaign",
    imageUrl: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.52.38%20PM.jpeg",
    section: "horizontal",
    linkType: "category",
    linkValue: "beauty-electronics",
    active: true,
    order: 3
  }
];

// Initial Videos
export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: "v1",
    title: "Olaplex No. 3 Bond Perfector Hair Transformation",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-applying-makeup-41221-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    category: "haircare",
    linkedProductId: "p1",
    active: true,
    order: 1
  },
  {
    id: "v2",
    title: "3-in-1 Hot Air Brush Blowout Tutorial",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-combing-her-hair-in-front-of-a-mirror-41484-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=600&q=80",
    category: "beauty-electronics",
    linkedProductId: "p4",
    active: true,
    order: 2
  },
  {
    id: "v3",
    title: "P.Louise Eyeshadow Palette Swatches & Eye Makeup",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-female-model-posing-for-a-beauty-shot-41232-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    category: "makeup",
    linkedProductId: "p7",
    active: true,
    order: 3
  },
  {
    id: "v4",
    title: "Bioderma Deep Cleansing Skincare Routine",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-washing-her-face-with-water-41214-large.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    category: "skincare",
    linkedProductId: "p5",
    active: true,
    order: 4
  }
];

// Helper to seed empty collections
async function seedCollectionIfEmpty<T extends { id: string }>(
  collectionName: string,
  initialData: T[]
) {
  try {
    const snap = await getDocs(collection(db, collectionName));
    if (snap.empty) {
      console.log(`Seeding initial ${collectionName}...`);
      const batch = writeBatch(db);
      initialData.forEach((item) => {
        const ref = doc(db, collectionName, item.id);
        batch.set(ref, item);
      });
      await batch.commit();
    }
  } catch (err) {
    console.error(`Error seeding ${collectionName}:`, err);
  }
}

// 1. PRODUCTS
export function subscribeProducts(callback: (products: Product[]) => void) {
  seedCollectionIfEmpty("products", initialProducts);

  const colRef = collection(db, "products");
  return onSnapshot(colRef, (snapshot) => {
    const list: Product[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as Product);
    });
    if (list.length > 0) {
      callback(list);
    } else {
      callback(initialProducts);
    }
  }, (error) => {
    console.error("Products subscription error:", error);
    callback(initialProducts);
  });
}

export async function saveProduct(product: Product) {
  const ref = doc(db, "products", product.id);
  await setDoc(ref, product, { merge: true });
}

export async function deleteProduct(id: string) {
  const ref = doc(db, "products", id);
  await deleteDoc(ref);
}

// 2. CATEGORIES
export function subscribeCategories(callback: (categories: CategoryItem[]) => void) {
  seedCollectionIfEmpty("categories", INITIAL_CATEGORIES);

  const colRef = collection(db, "categories");
  return onSnapshot(colRef, (snapshot) => {
    const list: CategoryItem[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as CategoryItem);
    });
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    if (list.length > 0) {
      callback(list);
    } else {
      callback(INITIAL_CATEGORIES);
    }
  }, (error) => {
    console.error("Categories subscription error:", error);
    callback(INITIAL_CATEGORIES);
  });
}

export async function saveCategory(category: CategoryItem) {
  const ref = doc(db, "categories", category.id);
  await setDoc(ref, category, { merge: true });
}

export async function deleteCategory(id: string) {
  const ref = doc(db, "categories", id);
  await deleteDoc(ref);
}

// 3. BRANDS
export function subscribeBrands(callback: (brands: Brand[]) => void) {
  seedCollectionIfEmpty("brands", initialBrands);

  const colRef = collection(db, "brands");
  return onSnapshot(colRef, (snapshot) => {
    const list: Brand[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as Brand);
    });
    if (list.length > 0) {
      callback(list);
    } else {
      callback(initialBrands);
    }
  }, (error) => {
    console.error("Brands subscription error:", error);
    callback(initialBrands);
  });
}

export async function saveBrand(brand: Brand) {
  const ref = doc(db, "brands", brand.id);
  await setDoc(ref, brand, { merge: true });
}

export async function deleteBrand(id: string) {
  const ref = doc(db, "brands", id);
  await deleteDoc(ref);
}

// 4. BANNERS
export function subscribeBanners(callback: (banners: BannerItem[]) => void) {
  seedCollectionIfEmpty("banners", INITIAL_BANNERS);

  const colRef = collection(db, "banners");
  return onSnapshot(colRef, (snapshot) => {
    const list: BannerItem[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as BannerItem);
    });
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    if (list.length > 0) {
      callback(list);
    } else {
      callback(INITIAL_BANNERS);
    }
  }, (error) => {
    console.error("Banners subscription error:", error);
    callback(INITIAL_BANNERS);
  });
}

export async function saveBanner(banner: BannerItem) {
  const ref = doc(db, "banners", banner.id);
  await setDoc(ref, banner, { merge: true });
}

export async function deleteBanner(id: string) {
  const ref = doc(db, "banners", id);
  await deleteDoc(ref);
}

// 5. VIDEOS
export function subscribeVideos(callback: (videos: VideoItem[]) => void) {
  seedCollectionIfEmpty("videos", INITIAL_VIDEOS);

  const colRef = collection(db, "videos");
  return onSnapshot(colRef, (snapshot) => {
    const list: VideoItem[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as VideoItem);
    });
    list.sort((a, b) => (a.order || 0) - (b.order || 0));
    if (list.length > 0) {
      callback(list);
    } else {
      callback(INITIAL_VIDEOS);
    }
  }, (error) => {
    console.error("Videos subscription error:", error);
    callback(INITIAL_VIDEOS);
  });
}

export async function saveVideo(video: VideoItem) {
  const ref = doc(db, "videos", video.id);
  await setDoc(ref, video, { merge: true });
}

export async function deleteVideo(id: string) {
  const ref = doc(db, "videos", id);
  await deleteDoc(ref);
  await deleteVideoFile(id);
}

// 6. SITE SETTINGS & LOGO
export function subscribeSiteSettings(callback: (settings: SiteSettings) => void) {
  const docRef = doc(db, "settings", "general");
  return onSnapshot(docRef, (docSnap) => {
    if (docSnap.exists()) {
      callback({ ...INITIAL_SITE_SETTINGS, ...(docSnap.data() as SiteSettings) });
    } else {
      // Seed default settings
      setDoc(docRef, INITIAL_SITE_SETTINGS, { merge: true }).catch(console.error);
      callback(INITIAL_SITE_SETTINGS);
    }
  }, (error) => {
    console.error("Settings subscription error:", error);
    callback(INITIAL_SITE_SETTINGS);
  });
}

export async function saveSiteSettings(settings: SiteSettings) {
  const ref = doc(db, "settings", "general");
  await setDoc(ref, settings, { merge: true });
}

export async function seedFirestoreIfEmpty() {
  await seedCollectionIfEmpty("products", initialProducts);
  await seedCollectionIfEmpty("categories", INITIAL_CATEGORIES);
  await seedCollectionIfEmpty("brands", initialBrands);
  await seedCollectionIfEmpty("banners", INITIAL_BANNERS);
  await seedCollectionIfEmpty("videos", INITIAL_VIDEOS);
}

// 7. ORDERS
export async function createOrder(order: Order) {
  const ref = doc(db, "orders", order.id);
  await setDoc(ref, order);
}

export function subscribeOrders(callback: (orders: Order[]) => void) {
  const colRef = collection(db, "orders");
  return onSnapshot(colRef, (snapshot) => {
    const list: Order[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as Order);
    });
    list.sort((a, b) => b.createdAt - a.createdAt);
    callback(list);
  }, (error) => {
    console.error("Orders subscription error:", error);
    callback([]);
  });
}

export function subscribeUserOrders(userId: string, callback: (orders: Order[]) => void) {
  const colRef = collection(db, "orders");
  const q = query(colRef, where("userId", "==", userId));
  return onSnapshot(q, (snapshot) => {
    const list: Order[] = [];
    snapshot.forEach((docSnap) => {
      list.push(docSnap.data() as Order);
    });
    list.sort((a, b) => b.createdAt - a.createdAt);
    callback(list);
  }, (error) => {
    console.error("User orders subscription error:", error);
    callback([]);
  });
}

export async function updateOrderStatus(orderId: string, status: Order["status"]) {
  const ref = doc(db, "orders", orderId);
  await setDoc(ref, { status }, { merge: true });
}

