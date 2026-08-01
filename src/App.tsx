import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SmartFloatingMenu } from "./components/SmartFloatingMenu";
import { ProductCard } from "./components/ProductCard";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { ProductComparisonModal } from "./components/ProductComparisonModal";
import { SearchModal } from "./components/SearchModal";
import { SiteLoader } from "./components/SiteLoader";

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

// Full Pages
import { ShopPage } from "./components/pages/ShopPage";
import { JournalPage } from "./components/pages/JournalPage";
import { AboutPage } from "./components/pages/AboutPage";
import { ContactPage } from "./components/pages/ContactPage";

// Datasets
import { PRODUCTS as sampleProducts } from "./data/products";
import { Product, CartItem, PageView, ProductCategory, ProductVariant } from "./types";

export function App() {
  const [siteLoading, setSiteLoading] = useState(true);
  const [activeView, setActiveView] = useState<PageView>("home");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all");
  const [selectedBrand, setSelectedBrand] = useState<string | "all">("all");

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

  const wishlistedProducts = sampleProducts.filter((p) => wishlistIds.includes(p.id));
  const comparedProducts = sampleProducts.filter((p) => comparedIds.includes(p.id));

  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 flex flex-col justify-between selection:bg-amber-200 selection:text-stone-900">
      {/* Site Splash Loader */}
      {siteLoading && <SiteLoader onComplete={() => setSiteLoading(false)} />}

      {/* Enterprise Schema & Meta Titles */}
      <SEOContainer activeView={activeView} />

      {/* Global Header */}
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
      />

      {/* Main Content Area Routing */}
      <main className="flex-1">
        {activeView === "home" && (
          <>
            <TwoColumnBanners images={[
              "https://dmqvyrsbaszmina8.public.blob.vercel-storage.com/WhatsApp%20Image%202026-07-31%20at%2011.52.38%20PM%20%281%29.jpeg",
              "https://dmqvyrsbaszmina8.public.blob.vercel-storage.com/WhatsApp%20Image%202026-07-31%20at%2011.58.59%20PM%20%281%29.jpeg"
            ]} />
            <HeroBanner setActiveView={setActiveView} />
            <CategoryGrid
              setActiveView={setActiveView}
              setSelectedCategory={(cat) => setSelectedCategory(cat as any)}
            />
            <BannerCarousel images={[
              "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.15%20PM%20%281%29.jpeg",
              "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.15%20PM.jpeg"
            ]} />
            
            <TwoColumnBanners images={[
              "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.16%20PM%20%281%29.jpeg",
              "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.16%20PM%20%282%29.jpeg",
              "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.16%20PM.jpeg",
              "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.17%20PM.jpeg"
            ]} />

            <HorizontalBanner imageUrl="https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.14%20PM%20%281%29.jpeg" />
            
            <HorizontalBanner imageUrl="https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.42.14%20PM.jpeg" />
            
            <ProductSlider
              title="Combo Offer"
              subtitle="Value packs and special combos."
              products={sampleProducts.slice(0, 8)}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={(p) => handleAddToCart(p)}
              onToggleWishlist={handleToggleWishlist}
              wishlistIds={wishlistIds}
            />

            <HorizontalBanner imageUrl="https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/bannersandposters/WhatsApp%20Image%202026-07-31%20at%2011.52.38%20PM.jpeg" />
            
            <FeaturedCollections
              products={sampleProducts}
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
              subtitle="Discover our latest professional beauty products."
              products={sampleProducts.slice(8, 16)}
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
            products={sampleProducts}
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

        {activeView === "ai-routine" && (
          <div className="py-8 bg-[#FDFCFB] min-h-screen">
            <AIRoutineBuilder
              products={sampleProducts}
              onSelectProduct={(p) => setQuickViewProduct(p)}
            />
          </div>
        )}

        {activeView === "quiz" && (
          <div className="py-12 bg-white min-h-screen">
            <HairSkinQuiz
              products={sampleProducts}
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
      </main>

      {/* Global Footer with Developer Credit */}
      <Footer setActiveView={setActiveView} />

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

      {/* WhatsApp Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        items={cartItems}
        onClearCart={handleClearCart}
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
        products={sampleProducts}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />
    </div>
  );
}

export default App;
