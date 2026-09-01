import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { ProductComparisonModal } from "./components/ProductComparisonModal";
import { SearchModal } from "./components/SearchModal";
import { LoginModal } from "./components/LoginModal";
import { auth } from "./lib/firebase";

// Home Page Sections
import { HeroBanner } from "./components/sections/HeroBanner";
import { CategoryGrid } from "./components/sections/CategoryGrid";
import { FeaturedCollections } from "./components/sections/FeaturedCollections";
import { AIRoutineBuilder } from "./components/sections/AIRoutineBuilder";
import { HairSkinQuiz } from "./components/sections/HairSkinQuiz";
import { BeforeAfterShowcase } from "./components/sections/BeforeAfterShowcase";
import { IngredientExplorer } from "./components/sections/IngredientExplorer";
import { AuthenticityVerification } from "./components/sections/AuthenticityVerification";
import { SalonProHub } from "./components/sections/SalonProHub";
import { BrandsShowcase } from "./components/sections/BrandsShowcase";
import { BeautyJournal } from "./components/sections/BeautyJournal";
import { InteractiveFormsSection } from "./components/sections/InteractiveFormsSection";
import { SEOContainer } from "./components/sections/SEOContainer";
import { ProductSlider } from "./components/sections/ProductSlider";
import { HorizontalBanner, TwoColumnBanners, BannerCarousel } from "./components/sections/BannerBlocks";
import { VideoReelsSection } from "./components/sections/VideoReelsSection";

// Full Pages
import { ShopPage } from "./components/pages/ShopPage";
import { JournalPage } from "./components/pages/JournalPage";
import { AboutPage } from "./components/pages/AboutPage";
import { ContactPage } from "./components/pages/ContactPage";
import { BrandsPage } from "./components/pages/BrandsPage";
import { AdminPage } from "./components/pages/AdminPage";

// Datasets & Firestore Services
import { PRODUCTS as sampleProducts } from "./data/products";
import { BRANDS as sampleBrands } from "./data/brands";
import {
  Product,
  CartItem,
  PageView,
  ProductCategory,
  ProductVariant,
  Brand,
  CategoryItem,
  BannerItem,
  VideoItem,
  SiteSettings
} from "./types";
import {
  subscribeProducts,
  subscribeCategories,
  subscribeBrands,
  subscribeBanners,
  subscribeVideos,
  subscribeSiteSettings,
  seedFirestoreIfEmpty,
  INITIAL_CATEGORIES,
  INITIAL_BANNERS,
  INITIAL_VIDEOS,
  INITIAL_SITE_SETTINGS
} from "./services/firestoreService";

import { AdminAuthModal } from "./components/AdminAuthModal";

import { HistoryPage } from "./components/pages/HistoryPage";

export function App() {
  // Navigation & View State
  const [activeView, setActiveView] = useState<PageView>("home");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [selectedBrand, setSelectedBrand] = useState<string | "all">("all");

  // Real-time Firestore Collections State
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [brands, setBrands] = useState<Brand[]>(sampleBrands);
  const [banners, setBanners] = useState<BannerItem[]>(INITIAL_BANNERS);
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);

  // Auth State
  const [user, setUser] = useState<any>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u: any) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  // Seed Firestore & Subscribe to Realtime Updates
  useEffect(() => {
    seedFirestoreIfEmpty();

    const unsubProducts = subscribeProducts((data) => {
      if (data && data.length > 0) setProducts(data);
    });

    const unsubCategories = subscribeCategories((data) => {
      if (data && data.length > 0) setCategories(data);
    });

    const unsubBrands = subscribeBrands((data) => {
      if (data && data.length > 0) setBrands(data);
    });

    const unsubBanners = subscribeBanners((data) => {
      if (data && data.length > 0) setBanners(data);
    });

    const unsubVideos = subscribeVideos((data) => {
      if (data && data.length > 0) setVideos(data);
    });

    const unsubSettings = subscribeSiteSettings((data) => {
      if (data) setSiteSettings(data);
    });

    return () => {
      unsubProducts();
      unsubCategories();
      unsubBrands();
      unsubBanners();
      unsubVideos();
      unsubSettings();
    };
  }, []);

  // Hash Navigation Handler (for /#admin or direct links)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === "#admin" || hash === "#/admin") {
        setActiveView("admin");
      } else if (hash === "#brands" || hash === "#/brands") {
        setActiveView("brands");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Sync hash when activeView changes to admin
  useEffect(() => {
    if (activeView === "admin" && !window.location.hash.includes("admin")) {
      window.location.hash = "admin";
    }
  }, [activeView]);

  // Local Storage Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("tisfy_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Local Storage Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("tisfy_wishlist");
      return saved ? JSON.parse(saved) : ["p1", "p2"];
    } catch {
      return ["p1", "p2"];
    }
  });

  // Comparison State
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  // Modals & Drawers State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem("tisfy_cart", JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem("tisfy_wishlist", JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  // Cart Operations
  const handleAddToCart = (product: Product, variant?: ProductVariant, quantity: number = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVariant?.id === variant?.id
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedVariant: variant, quantity }];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, variantId: string | undefined, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedVariant?.id === variantId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string, variantId?: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedVariant?.id === variantId)
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist Operations
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) =>
      prev.includes(product.id) ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );
  };

  // Comparison Operations
  const handleToggleCompare = (product: Product) => {
    setComparedIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      } else {
        if (prev.length >= 4) {
          alert("You can compare up to 4 products simultaneously.");
          return prev;
        }
        return [...prev, product.id];
      }
    });
  };

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));
  const comparedProducts = products.filter((p) => comparedIds.includes(p.id));

  // Banner Click Linking Navigation
  const handleBannerClick = (banner: BannerItem) => {
    if (!banner || !banner.linkValue) return;

    if (banner.linkType === "category") {
      setSelectedCategory(banner.linkValue as ProductCategory);
      setActiveView("shop");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (banner.linkType === "brand") {
      setSelectedBrand(banner.linkValue);
      setActiveView("brands");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (banner.linkType === "product") {
      const prod = products.find(
        (p) => p.id === banner.linkValue || p.name.toLowerCase() === banner.linkValue.toLowerCase()
      );
      if (prod) {
        setQuickViewProduct(prod);
      } else {
        setActiveView("shop");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (banner.linkType === "custom") {
      if (banner.linkValue.startsWith("http")) {
        window.open(banner.linkValue, "_blank");
      } else {
        window.location.hash = banner.linkValue;
      }
    }
  };

  // Dynamic Banners Helper
  const topBarBanners = banners.filter((b) => b.section === "top_bar" && b.active !== false);
  const heroBanners = banners.filter((b) => b.section === "hero" && b.active !== false);
  const carouselBanners = banners.filter((b) => b.section === "carousel" && b.active !== false);
  const twoColumnBanners = banners.filter((b) => b.section === "two_column" && b.active !== false);
  const horizontalBanners = banners.filter((b) => b.section === "horizontal" && b.active !== false);

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 flex flex-col justify-between selection:bg-rose-200 selection:text-stone-900">
      
      {/* Enterprise Schema & Meta Titles */}
      <SEOContainer activeView={activeView} />

      {/* Global Header (Hidden on Admin Page for full CRM width) */}
      {activeView !== "admin" && (
        <Header
          activeView={activeView}
          setActiveView={setActiveView}
          cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          wishlistCount={wishlistIds.length}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenSearch={() => setIsSearchModalOpen(true)}
          onOpenComparison={() => setIsCompareModalOpen(true)}
          selectedCategory={selectedCategory as ProductCategory}
          setSelectedCategory={(cat) => setSelectedCategory(cat as any)}
          user={user}
          siteSettings={siteSettings}
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogoutClick={() => {
            auth.signOut();
            setActiveView("home");
          }}
        />
      )}

      {/* Main Content Area Routing */}
      <main className="flex-1">
        {activeView === "home" && (
          <>
            {/* Top Posters Above Hero Below Header */}
            <TwoColumnBanners
              banners={topBarBanners}
              onBannerClick={handleBannerClick}
            />

            <HeroBanner setActiveView={setActiveView} />

            {/* Slideable Video Reels Section */}
            <VideoReelsSection
              videos={videos}
              products={products}
              onSelectProduct={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p)}
            />

            <CategoryGrid
              setActiveView={setActiveView}
              setSelectedCategory={(cat) => setSelectedCategory(cat as any)}
            />

            <BannerCarousel
              banners={carouselBanners}
              onBannerClick={handleBannerClick}
            />

            <TwoColumnBanners
              banners={twoColumnBanners}
              onBannerClick={handleBannerClick}
            />

            {horizontalBanners[0] && (
              <HorizontalBanner
                banner={horizontalBanners[0]}
                onBannerClick={handleBannerClick}
              />
            )}

            {horizontalBanners[1] && (
              <HorizontalBanner
                banner={horizontalBanners[1]}
                onBannerClick={handleBannerClick}
              />
            )}

            <ProductSlider
              title="Combo Offers & Value Sets"
              subtitle="Salon-grade bundling for maximum savings."
              products={products.slice(0, 8)}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlistIds}
            />

            {horizontalBanners[2] && (
              <HorizontalBanner
                banner={horizontalBanners[2]}
                onBannerClick={handleBannerClick}
              />
            )}

            <FeaturedCollections
              products={products}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlistIds}
              onViewAll={() => {
                setActiveView("shop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />

            <ProductSlider
              title="New Arrivals"
              subtitle="Discover our latest professional beauty innovations."
              products={products.slice(8, 16)}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlistIds}
            />

            <BrandsShowcase
              setActiveView={setActiveView}
              onSelectBrand={(b) => setSelectedBrand(b)}
            />
          </>
        )}

        {activeView === "shop" && (
          <ShopPage
            products={products}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={(p) => handleAddToCart(p)}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onToggleCompare={handleToggleCompare}
            comparedIds={comparedIds}
          />
        )}

        {activeView === "brands" && (
          <BrandsPage
            brands={brands}
            products={products}
            selectedBrandId={selectedBrand}
            onSelectBrand={(bId) => setSelectedBrand(bId)}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={(p) => handleAddToCart(p)}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            setActiveView={setActiveView}
          />
        )}

        {activeView === "admin" && (
          isAdminAuthenticated ? (
            <AdminPage
              products={products}
              categories={categories}
              brands={brands}
              banners={banners}
              videos={videos}
              siteSettings={siteSettings}
              setActiveView={setActiveView}
            />
          ) : (
            <AdminAuthModal 
              onSuccess={() => setIsAdminAuthenticated(true)}
              onCancel={() => setActiveView("home")}
            />
          )
        )}

        {activeView === "ai-routine" && (
          <div className="py-8 bg-[#FDFCFB] min-h-screen">
            <AIRoutineBuilder
              products={products}
              onSelectProduct={(p) => setQuickViewProduct(p)}
            />
          </div>
        )}

        {activeView === "quiz" && (
          <div className="py-12 bg-white min-h-screen">
            <HairSkinQuiz
              products={products}
              onSelectProduct={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p)}
            />
          </div>
        )}

        {activeView === "salon-pro" && <SalonProHub />}

        {activeView === "authenticity" && (
          <div className="py-12 bg-white min-h-screen">
            <AuthenticityVerification />
          </div>
        )}

        {activeView === "ingredients" && <IngredientExplorer />}

        {activeView === "journal" && <JournalPage />}

        {activeView === "about" && <AboutPage />}

        {activeView === "contact" && <ContactPage />}

        {activeView === "history" && (
          <HistoryPage
            user={user}
            siteSettings={siteSettings}
            onOpenLogin={() => setIsLoginModalOpen(true)}
            onNavigate={setActiveView}
          />
        )}
      </main>

      {/* Global Footer (Hidden on Admin Page) */}
      {activeView !== "admin" && <Footer setActiveView={setActiveView} siteSettings={siteSettings} />}

      {/* Product Quick View Detail Modal */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutModalOpen(true);
        }}
      />

      {/* Checkout Modal with Dynamic UPI QR & 10-Min Gateway */}
      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        items={cartItems}
        onClearCart={handleClearCart}
        user={user}
        siteSettings={siteSettings}
        onNavigate={setActiveView}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      {/* Saved Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistedProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p)}
      />

      {/* Product Comparison Matrix Modal */}
      <ProductComparisonModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparedProducts={comparedProducts}
        onRemoveFromCompare={handleToggleCompare}
        onAddToCart={(p) => handleAddToCart(p)}
      />

      {/* Live Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        products={products}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />
    </div>
  );
}

export default App;
