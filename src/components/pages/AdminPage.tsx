import React, { useState, useEffect } from "react";
import {
  Product,
  Brand,
  CategoryItem,
  BannerItem,
  VideoItem,
  ProductCategory,
  Order,
  SiteSettings
} from "../../types";
import {
  saveProduct,
  deleteProduct,
  saveCategory,
  deleteCategory,
  saveBrand,
  deleteBrand,
  saveBanner,
  deleteBanner,
  saveVideo,
  deleteVideo,
  subscribeOrders,
  updateOrderStatus,
  saveSiteSettings,
  INITIAL_SITE_SETTINGS
} from "../../services/firestoreService";
import { compressImage } from "../../lib/imageCompressor";
import { storeVideoFile, resolveVideoUrl } from "../../lib/indexedDbStorage";
import {
  LayoutDashboard,
  Image as ImageIcon,
  FolderTree,
  Package,
  Award,
  Video,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  Upload,
  CheckCircle2,
  Search,
  ExternalLink,
  RefreshCw,
  Eye,
  ArrowUpRight,
  ShoppingCart,
  Clock,
  AlertCircle,
  Sliders,
  SlidersHorizontal,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Globe,
  Truck,
  RotateCcw,
  Film,
  MessageSquare
} from "lucide-react";

interface AdminPageProps {
  products: Product[];
  categories: CategoryItem[];
  brands: Brand[];
  banners: BannerItem[];
  videos: VideoItem[];
  siteSettings?: SiteSettings;
  setActiveView: (view: any) => void;
}

type AdminTab = "dashboard" | "settings" | "banners" | "categories" | "products" | "brands" | "videos" | "orders";

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  categories,
  brands,
  banners,
  videos,
  siteSettings = INITIAL_SITE_SETTINGS,
  setActiveView
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeOrders(setOrders);
    return () => unsubscribe();
  }, []);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      
      {/* Top Header Bar */}
      <header className="bg-gray-900 text-white border-b border-gray-800 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-rose-600 rounded-xl text-white font-black text-sm">
            CRM
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Tisfy Shop Control Center
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                Live Sync
              </span>
            </h1>
            <p className="text-xs text-gray-400">Manage real-time catalog, store logo, banners, categories, products & video reels</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView("home")}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors border border-white/10"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Storefront</span>
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {statusMessage && (
        <div className="fixed top-16 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Main Admin Layout */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto p-4 sm:p-6 gap-6">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0 bg-white rounded-2xl p-3 shadow-sm border border-gray-200 self-start">
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "dashboard"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "settings"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 text-rose-500" />
              <div className="flex-1 flex items-center justify-between">
                <span>Store & Logo</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] bg-rose-100 text-rose-700 font-bold">New</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab("banners")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "banners"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Banners & Posters</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-200/60 font-semibold">{banners.length}</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab("categories")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "categories"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <FolderTree className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Categories</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-200/60 font-semibold">{categories.length}</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab("products")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "products"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Package className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Products Catalog</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-200/60 font-semibold">{products.length}</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab("brands")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "brands"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Award className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Brands</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-200/60 font-semibold">{brands.length}</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab("videos")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "videos"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Video className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Video Reels</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-200/60 font-semibold">{videos.length}</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "orders"
                  ? "bg-rose-600 text-white shadow-md"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <div className="flex-1 flex items-center justify-between">
                <span>Orders</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-gray-200/60 font-semibold">{orders.length}</span>
              </div>
            </button>
          </nav>

          <div className="mt-8 pt-4 border-t border-gray-100 px-2 text-[11px] text-gray-500 font-medium">
            <p className="flex items-center gap-1.5 text-emerald-700 font-semibold mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Firestore Realtime DB Active
            </p>
            <p>Changes publish instantly across all user sessions.</p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-w-0">
          {activeTab === "orders" && (
            <OrdersTab 
              orders={orders}
              onNotify={showStatus}
            />
          )}

          {activeTab === "settings" && (
            <SiteSettingsTab
              siteSettings={siteSettings}
              onNotify={showStatus}
            />
          )}

          {activeTab === "dashboard" && (
            <DashboardTab
              products={products}
              categories={categories}
              brands={brands}
              banners={banners}
              videos={videos}
              siteSettings={siteSettings}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === "banners" && (
            <BannersTab
              banners={banners}
              categories={categories}
              products={products}
              brands={brands}
              onNotify={showStatus}
            />
          )}

          {activeTab === "categories" && (
            <CategoriesTab
              categories={categories}
              products={products}
              onNotify={showStatus}
            />
          )}

          {activeTab === "products" && (
            <ProductsTab
              products={products}
              categories={categories}
              brands={brands}
              onNotify={showStatus}
            />
          )}

          {activeTab === "brands" && (
            <BrandsTab
              brands={brands}
              products={products}
              onNotify={showStatus}
            />
          )}

          {activeTab === "videos" && (
            <VideosTab
              videos={videos}
              products={products}
              categories={categories}
              onNotify={showStatus}
            />
          )}
        </main>
      </div>
    </div>
  );
};

/* ---------------- DASHBOARD OVERVIEW TAB ---------------- */
const DashboardTab: React.FC<{
  products: Product[];
  categories: CategoryItem[];
  brands: Brand[];
  banners: BannerItem[];
  videos: VideoItem[];
  siteSettings: SiteSettings;
  setActiveTab: (tab: AdminTab) => void;
}> = ({ products, categories, brands, banners, videos, siteSettings, setActiveTab }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 mb-1">CRM Store Overview</h2>
            <p className="text-xs text-gray-500">Real-time store management, custom logo branding, and fast catalog sync.</p>
          </div>
          <button
            onClick={() => setActiveTab("settings")}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-900 text-white hover:bg-black text-xs font-bold transition-all shadow-sm self-start sm:self-auto"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-rose-400" />
            <span>Customize Store & Logo</span>
          </button>
        </div>

        {/* Current Branding Snapshot */}
        <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-gray-900 via-gray-800 to-rose-950 text-white border border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center border border-white/20 shrink-0 shadow-inner">
              <img src={siteSettings.logoUrl} alt={siteSettings.storeName} className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-wide flex items-center gap-2">
                {siteSettings.storeName}
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500 text-white font-bold">Active Brand</span>
              </h3>
              <p className="text-xs text-gray-300 line-clamp-1">{siteSettings.tagline}</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab("settings")}
            className="text-xs text-rose-300 hover:text-rose-200 font-bold underline underline-offset-4 flex items-center gap-1"
          >
            Change Logo / Info <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 mt-5">
          <div
            onClick={() => setActiveTab("settings")}
            className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-rose-600 mb-1.5">
              <SlidersHorizontal className="w-4 h-4" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-lg font-black text-gray-900">Custom</p>
            <p className="text-[11px] font-semibold text-rose-800">Store & Logo</p>
          </div>

          <div
            onClick={() => setActiveTab("products")}
            className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-orange-600 mb-1.5">
              <Package className="w-4 h-4" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-lg font-black text-gray-900">{products.length}</p>
            <p className="text-[11px] font-semibold text-orange-800">Products</p>
          </div>

          <div
            onClick={() => setActiveTab("banners")}
            className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-purple-600 mb-1.5">
              <ImageIcon className="w-4 h-4" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-lg font-black text-gray-900">{banners.length}</p>
            <p className="text-[11px] font-semibold text-purple-800">Banners</p>
          </div>

          <div
            onClick={() => setActiveTab("categories")}
            className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-blue-600 mb-1.5">
              <FolderTree className="w-4 h-4" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-lg font-black text-gray-900">{categories.length}</p>
            <p className="text-[11px] font-semibold text-blue-800">Categories</p>
          </div>

          <div
            onClick={() => setActiveTab("brands")}
            className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-amber-600 mb-1.5">
              <Award className="w-4 h-4" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-lg font-black text-gray-900">{brands.length}</p>
            <p className="text-[11px] font-semibold text-amber-800">Brands</p>
          </div>

          <div
            onClick={() => setActiveTab("videos")}
            className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-emerald-600 mb-1.5">
              <Video className="w-4 h-4" />
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-lg font-black text-gray-900">{videos.length}</p>
            <p className="text-[11px] font-semibold text-emerald-800">Reels</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-rose-600" />
            <span>Top Bar Banners</span>
          </h3>
          <div className="space-y-3">
            {banners.filter((b) => b.section === "top_bar").map((b) => (
              <div key={b.id} className="flex items-center gap-3 p-2 border border-gray-100 rounded-xl bg-gray-50">
                <img src={b.imageUrl} alt={b.name} className="w-16 h-10 object-cover rounded-lg border" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-gray-900 truncate">{b.name}</p>
                  <p className="text-[10px] text-gray-500">Target: {b.linkValue || "None"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Video className="w-4 h-4 text-rose-600" />
            <span>Featured Video Reels</span>
          </h3>
          <div className="space-y-3">
            {videos.slice(0, 3).map((v) => (
              <div key={v.id} className="flex items-center gap-3 p-2 border border-gray-100 rounded-xl bg-gray-50">
                <img src={v.thumbnailUrl || "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80"} alt={v.title} className="w-12 h-12 object-cover rounded-lg border bg-black" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-gray-900 truncate">{v.title}</p>
                  <p className="text-[10px] text-rose-600 font-semibold">{v.category || "General"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- SITE SETTINGS & LOGO TAB ---------------- */
const PRESET_LOGOS = [
  {
    name: "Tisfy Official Monogram (Default)",
    url: "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG",
  },
  {
    name: "Gold Luxury Salon Typography",
    url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Modern Minimalist Noir Beauty",
    url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80",
  },
];

const SiteSettingsTab: React.FC<{
  siteSettings: SiteSettings;
  onNotify: (msg: string) => void;
}> = ({ siteSettings, onNotify }) => {
  const [formData, setFormData] = useState<SiteSettings>(siteSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);

  // Sync state when props change
  useEffect(() => {
    setFormData(siteSettings);
  }, [siteSettings]);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLogoUploading(true);
    try {
      // Compress the logo to a clean, fast-loading image (preserves transparency for PNG)
      const compressedLogo = await compressImage(file, 600, 300, 0.9);
      setFormData((prev) => ({ ...prev, logoUrl: compressedLogo }));
      onNotify("Logo image selected & optimized!");
    } catch (err) {
      alert("Failed to process logo image. Please try another image.");
    } finally {
      setLogoUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.logoUrl.trim()) {
      alert("Website logo is required!");
      return;
    }
    if (!formData.storeName.trim()) {
      alert("Store name is required!");
      return;
    }

    setIsSaving(true);
    try {
      await saveSiteSettings(formData);
      onNotify("Store logo and settings saved permanently to Firestore!");
    } catch (err: any) {
      alert("Error saving settings: " + (err.message || "Please check connection"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetDefaults = () => {
    if (confirm("Reset store branding & contact info to official Tisfy Shop defaults?")) {
      setFormData(INITIAL_SITE_SETTINGS);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-rose-600" />
            Website Logo & Store Identity
          </h2>
          <p className="text-xs text-gray-500">
            Upload custom website logo, customize top announcement bar, UPI ID & physical store contact info.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-all border border-gray-200 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* SECTION 1: LOGO MANAGEMENT */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-600" />
            <span>Store Logo Management</span>
          </h3>
          <p className="text-xs text-gray-500 mb-5">
            This logo will appear across your storefront header, mobile drawer, and footer.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Live Logo Preview Box */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-gray-700">Current Logo Live Preview</label>
              
              {/* Light background preview */}
              <div className="p-4 rounded-xl border border-gray-200 bg-white flex flex-col items-center justify-center min-h-[110px] shadow-sm relative group">
                <span className="absolute top-1.5 left-2 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                  Storefront Header (Light)
                </span>
                <img
                  src={formData.logoUrl}
                  alt="Logo Preview"
                  className="max-h-16 max-w-full object-contain mt-3"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = INITIAL_SITE_SETTINGS.logoUrl;
                  }}
                />
              </div>

              {/* Dark background preview */}
              <div className="p-4 rounded-xl border border-gray-800 bg-gray-950 flex flex-col items-center justify-center min-h-[110px] shadow-sm relative">
                <span className="absolute top-1.5 left-2 text-[9px] font-bold text-gray-500 uppercase tracking-wider">
                  Footer (Dark)
                </span>
                <img
                  src={formData.logoUrl}
                  alt="Logo Preview Dark"
                  className="max-h-16 max-w-full object-contain mt-3"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = INITIAL_SITE_SETTINGS.logoUrl;
                  }}
                />
              </div>
            </div>

            {/* Upload & Direct URL Controls */}
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  1. Upload Logo from Device (PNG / JPG / WebP / SVG)
                </label>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-md">
                    <Upload className="w-4 h-4" />
                    <span>{logoUploading ? "Processing..." : "Choose & Upload Logo File"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      disabled={logoUploading}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[11px] text-gray-500">Auto-compressed & optimized for high-speed loading</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  2. Or Enter Direct Image URL
                </label>
                <input
                  type="text"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  placeholder="https://...png"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                  required
                />
              </div>

              {/* Quick Preset Logos */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  3. Quick Preset Logos:
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_LOGOS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData({ ...formData, logoUrl: preset.url })}
                      className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                        formData.logoUrl === preset.url
                          ? "bg-rose-50 border-rose-500 text-rose-700 font-bold"
                          : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: STORE IDENTITY & HEADER ANNOUNCEMENT */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-rose-600" />
            <span>Store Brand & Header Announcement</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Store Display Name</label>
              <input
                type="text"
                value={formData.storeName}
                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Brand Tagline</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Top Header Announcement Bar Text
              </label>
              <input
                type="text"
                value={formData.announcementText}
                onChange={(e) => setFormData({ ...formData, announcementText: e.target.value })}
                placeholder="e.g. Free Shipping on all orders above ₹999 across India!"
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Free Shipping Threshold (₹)
              </label>
              <input
                type="number"
                value={formData.freeShippingThreshold}
                onChange={(e) => setFormData({ ...formData, freeShippingThreshold: Number(e.target.value) })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                UPI Payment Gateway ID
              </label>
              <input
                type="text"
                value={formData.upiId}
                onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                placeholder="e.g. 6363250118@ybl"
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: CONTACT INFORMATION & ADDRESS */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Phone className="w-4 h-4 text-rose-600" />
            <span>Store Contact & Physical Address (Shown in Footer)</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Customer Support Phone</label>
              <input
                type="text"
                value={formData.supportPhone}
                onChange={(e) => setFormData({ ...formData, supportPhone: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp Support Number</label>
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Support Email Address</label>
              <input
                type="email"
                value={formData.supportEmail}
                onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-gray-700 mb-1">Store / Warehouse Address</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none h-16"
              />
            </div>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end gap-3 sticky bottom-4 z-20">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xl transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? "Saving to Firestore..." : "Save Website Logo & Settings Permanently"}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

/* ---------------- BANNERS MANAGER TAB ---------------- */
const BannersTab: React.FC<{
  banners: BannerItem[];
  categories: CategoryItem[];
  products: Product[];
  brands: Brand[];
  onNotify: (msg: string) => void;
}> = ({ banners, categories, products, brands, onNotify }) => {
  const [editingBanner, setEditingBanner] = useState<Partial<BannerItem> | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 1200, 800, 0.85);
        setEditingBanner((prev) => ({ ...prev, imageUrl: compressed }));
        onNotify("Banner image optimized and loaded!");
      } catch {
        alert("Failed to process banner image.");
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner?.name || !editingBanner?.imageUrl) {
      alert("Please provide banner title and image!");
      return;
    }

    const bannerToSave: BannerItem = {
      id: editingBanner.id || `banner_${Date.now()}`,
      name: editingBanner.name,
      imageUrl: editingBanner.imageUrl,
      section: editingBanner.section || "top_bar",
      linkType: editingBanner.linkType || "category",
      linkValue: editingBanner.linkValue || "",
      active: editingBanner.active !== false,
      order: editingBanner.order || banners.length + 1
    };

    await saveBanner(bannerToSave);
    setEditingBanner(null);
    onNotify("Banner saved successfully!");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this banner?")) {
      await deleteBanner(id);
      onNotify("Banner removed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Manage Banners & Posters</h2>
          <p className="text-xs text-gray-500">Add, replace, or re-link promotional posters dynamically across the site.</p>
        </div>

        <button
          onClick={() =>
            setEditingBanner({
              name: "",
              imageUrl: "",
              section: "top_bar",
              linkType: "category",
              linkValue: "haircare",
              active: true,
              order: banners.length + 1
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Banner</span>
        </button>
      </div>

      {/* Edit / Add Modal */}
      {editingBanner && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 shadow-md border-2 border-rose-500 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <h3 className="text-base font-extrabold text-gray-900">
              {editingBanner.id ? "Edit Banner" : "Add New Banner"}
            </h3>
            <button type="button" onClick={() => setEditingBanner(null)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Banner Name / Title</label>
              <input
                type="text"
                value={editingBanner.name || ""}
                onChange={(e) => setEditingBanner({ ...editingBanner, name: e.target.value })}
                placeholder="e.g. Summer Skincare Sale Banner"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Placement Section</label>
              <select
                value={editingBanner.section || "top_bar"}
                onChange={(e) => setEditingBanner({ ...editingBanner, section: e.target.value as any })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              >
                <option value="top_bar">Top Bar (Above Hero Section - 2 Columns)</option>
                <option value="hero">Hero Main Banner</option>
                <option value="carousel">Slideable Banner Carousel</option>
                <option value="two_column">Two Column Offer Banners</option>
                <option value="horizontal">Horizontal Full-Width Banner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Banner Image URL</label>
              <input
                type="text"
                value={editingBanner.imageUrl || ""}
                onChange={(e) => setEditingBanner({ ...editingBanner, imageUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium mb-2"
              />
              <div className="flex items-center gap-2">
                <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-semibold">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image File</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Link Destination Type</label>
              <select
                value={editingBanner.linkType || "category"}
                onChange={(e) => setEditingBanner({ ...editingBanner, linkType: e.target.value as any })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium mb-2"
              >
                <option value="category">Link to Category Page</option>
                <option value="product">Link to Specific Product</option>
                <option value="brand">Link to Brand Page</option>
                <option value="custom">Custom URL</option>
              </select>

              {editingBanner.linkType === "category" && (
                <select
                  value={editingBanner.linkValue || ""}
                  onChange={(e) => setEditingBanner({ ...editingBanner, linkValue: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              )}

              {editingBanner.linkType === "product" && (
                <select
                  value={editingBanner.linkValue || ""}
                  onChange={(e) => setEditingBanner({ ...editingBanner, linkValue: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (₹{p.price})</option>
                  ))}
                </select>
              )}

              {editingBanner.linkType === "brand" && (
                <select
                  value={editingBanner.linkValue || ""}
                  onChange={(e) => setEditingBanner({ ...editingBanner, linkValue: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                >
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {editingBanner.imageUrl && (
            <div className="pt-2">
              <p className="text-xs font-bold text-gray-700 mb-1">Image Preview:</p>
              <img src={editingBanner.imageUrl} alt="Preview" className="h-32 object-contain rounded-xl border bg-gray-50 p-1" />
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={() => setEditingBanner(null)}
              className="px-4 py-2 rounded-xl bg-gray-200 text-gray-800 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Banner To Firestore</span>
            </button>
          </div>
        </form>
      )}

      {/* Banners List */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {banners.map((banner) => (
            <div key={banner.id} className="border border-gray-200 rounded-2xl p-3 bg-gray-50/50 flex flex-col justify-between">
              <div>
                <div className="relative rounded-xl overflow-hidden bg-gray-200 mb-3 h-36">
                  <img src={banner.imageUrl} alt={banner.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold uppercase tracking-wider">
                    {banner.section}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-gray-900 truncate">{banner.name}</h3>
                <p className="text-[11px] text-gray-500 mt-1">
                  Target: <span className="font-semibold text-rose-600">{banner.linkValue || "General"}</span>
                </p>
              </div>

              <div className="flex items-center justify-between mt-4 pt-2 border-t border-gray-200">
                <button
                  onClick={() => setEditingBanner(banner)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 hover:text-rose-600"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  onClick={() => handleDelete(banner.id)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-800"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- CATEGORIES MANAGER TAB ---------------- */
const CategoriesTab: React.FC<{
  categories: CategoryItem[];
  products: Product[];
  onNotify: (msg: string) => void;
}> = ({ categories, products, onNotify }) => {
  const [editingCategory, setEditingCategory] = useState<Partial<CategoryItem> | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "coverImage" | "bannerImage") => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 800, 600, 0.85);
        setEditingCategory((prev) => ({ ...prev, [field]: compressed }));
        onNotify("Category image updated & compressed!");
      } catch {
        alert("Failed to process image.");
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory?.name || !editingCategory?.slug) {
      alert("Name and Slug are required!");
      return;
    }

    const catToSave: CategoryItem = {
      id: editingCategory.id || editingCategory.slug,
      name: editingCategory.name,
      slug: editingCategory.slug,
      description: editingCategory.description || "",
      coverImage: editingCategory.coverImage || "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=600&q=80",
      bannerImage: editingCategory.bannerImage || "",
      active: editingCategory.active !== false,
      order: editingCategory.order || categories.length + 1
    };

    await saveCategory(catToSave);
    setEditingCategory(null);
    onNotify("Category updated successfully!");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this category?")) {
      await deleteCategory(id);
      onNotify("Category deleted.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Manage Categories</h2>
          <p className="text-xs text-gray-500">Create & customize beauty categories with custom images & descriptions.</p>
        </div>

        <button
          onClick={() =>
            setEditingCategory({
              name: "",
              slug: "",
              description: "",
              coverImage: "",
              active: true,
              order: categories.length + 1
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
      </div>

      {editingCategory && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 shadow-md border-2 border-rose-500 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <h3 className="text-base font-extrabold text-gray-900">
              {editingCategory.id ? "Edit Category" : "Add Category"}
            </h3>
            <button type="button" onClick={() => setEditingCategory(null)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Category Name</label>
              <input
                type="text"
                value={editingCategory.name || ""}
                onChange={(e) => {
                  const val = e.target.value;
                  const slugVal = val.toLowerCase().replace(/[^a-z0-0]+/g, "-");
                  setEditingCategory({ ...editingCategory, name: val, slug: editingCategory.slug || slugVal });
                }}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Slug Identifier</label>
              <input
                type="text"
                value={editingCategory.slug || ""}
                onChange={(e) => setEditingCategory({ ...editingCategory, slug: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Description</label>
              <textarea
                value={editingCategory.description || ""}
                onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium h-16"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Cover Image URL</label>
              <input
                type="text"
                value={editingCategory.coverImage || ""}
                onChange={(e) => setEditingCategory({ ...editingCategory, coverImage: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium mb-2"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-200 text-gray-800 text-xs font-semibold">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Cover Image</span>
                <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "coverImage")} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={() => setEditingCategory(null)}
              className="px-4 py-2 rounded-xl bg-gray-200 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center gap-1"
            >
              <Save className="w-4 h-4" />
              <span>Save Category</span>
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const pCount = products.filter((p) => p.category === cat.slug).length;

          return (
            <div key={cat.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 flex items-center gap-4">
              <img src={cat.coverImage} alt={cat.name} className="w-16 h-16 object-cover rounded-xl border bg-gray-100" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-gray-900 truncate">{cat.name}</h3>
                <p className="text-[11px] text-gray-500 line-clamp-1">{cat.description}</p>
                <p className="text-[10px] text-rose-600 font-bold mt-1">{pCount} Products Linked</p>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button onClick={() => setEditingCategory(cat)} className="p-1.5 text-gray-600 hover:text-rose-600">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-rose-600 hover:text-rose-800">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- PRODUCTS MANAGER TAB ---------------- */
const ProductsTab: React.FC<{
  products: Product[];
  categories: CategoryItem[];
  brands: Brand[];
  onNotify: (msg: string) => void;
}> = ({ products, categories, brands, onNotify }) => {
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 800, 800, 0.85);
        setEditingProduct((prev) => ({ ...prev, image: compressed }));
        onNotify("Product image uploaded & compressed!");
      } catch {
        alert("Failed to process product image.");
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.price) {
      alert("Product name and price are required!");
      return;
    }

    const productToSave: Product = {
      id: editingProduct.id || `p_${Date.now()}`,
      name: editingProduct.name,
      brand: editingProduct.brand || (brands[0]?.name || "Generic"),
      category: (editingProduct.category || categories[0]?.slug || "haircare") as ProductCategory,
      subcategory: editingProduct.subcategory || "General",
      price: Number(editingProduct.price),
      originalPrice: Number(editingProduct.originalPrice || editingProduct.price),
      rating: Number(editingProduct.rating || 4.8),
      reviewCount: Number(editingProduct.reviewCount || 12),
      inStock: editingProduct.inStock !== false,
      isBestseller: Boolean(editingProduct.isBestseller),
      isSalonExclusive: Boolean(editingProduct.isSalonExclusive),
      isTrending: Boolean(editingProduct.isTrending),
      image: editingProduct.image || "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
      description: editingProduct.description || "",
      benefits: editingProduct.benefits || ["Dermatologist Approved"],
      keyIngredients: editingProduct.keyIngredients || ["Active Botanicals"],
      howToUse: editingProduct.howToUse || ["Apply to clean wet hair"],
      hairOrSkinType: editingProduct.hairOrSkinType || ["All Types"],
      concernsSolved: editingProduct.concernsSolved || ["Repair & Shine"]
    };

    await saveProduct(productToSave);
    setEditingProduct(null);
    onNotify("Product saved to database!");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this product?")) {
      await deleteProduct(id);
      onNotify("Product deleted.");
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Manage Products Catalog</h2>
          <p className="text-xs text-gray-500">Add, edit prices, update inventory & manage images for products.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
            />
          </div>

          <button
            onClick={() =>
              setEditingProduct({
                name: "",
                brand: brands[0]?.name || "Olaplex",
                category: "haircare",
                price: 1299,
                originalPrice: 1599,
                inStock: true,
                image: ""
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-md shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {editingProduct && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 shadow-md border-2 border-rose-500 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <h3 className="text-base font-extrabold text-gray-900">
              {editingProduct.id ? "Edit Product" : "Add New Product"}
            </h3>
            <button type="button" onClick={() => setEditingProduct(null)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Product Title</label>
              <input
                type="text"
                value={editingProduct.name || ""}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Brand</label>
              <select
                value={editingProduct.brand || ""}
                onChange={(e) => setEditingProduct({ ...editingProduct, brand: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              >
                {brands.map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Category</label>
              <select
                value={editingProduct.category || "haircare"}
                onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as any })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Price (₹)</label>
              <input
                type="number"
                value={editingProduct.price || 0}
                onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Original Price (₹)</label>
              <input
                type="number"
                value={editingProduct.originalPrice || 0}
                onChange={(e) => setEditingProduct({ ...editingProduct, originalPrice: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-gray-700 mb-1">Image URL</label>
              <input
                type="text"
                value={editingProduct.image || ""}
                onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium mb-2"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-200 text-gray-800 text-xs font-semibold">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Product Image</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-gray-700 mb-1">Description</label>
              <textarea
                value={editingProduct.description || ""}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium h-20"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
            <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2 rounded-xl bg-gray-200 text-xs font-bold">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center gap-1">
              <Save className="w-4 h-4" />
              <span>Save Product</span>
            </button>
          </div>
        </form>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="bg-gray-50 text-gray-900 uppercase text-[10px] tracking-wider font-extrabold border-b border-gray-200">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Brand</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="p-3 flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg border bg-gray-100 shrink-0" />
                    <div>
                      <p className="font-bold text-gray-900 line-clamp-1">{p.name}</p>
                      <p className="text-[10px] text-gray-400">ID: {p.id}</p>
                    </div>
                  </td>
                  <td className="p-3 font-semibold text-gray-800">{p.brand}</td>
                  <td className="p-3 font-medium text-rose-600">{p.category}</td>
                  <td className="p-3 font-bold text-gray-900">₹{p.price}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.inStock ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}>
                      {p.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button onClick={() => setEditingProduct(p)} className="p-1 text-gray-600 hover:text-rose-600">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-1 text-rose-600 hover:text-rose-800">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ---------------- BRANDS MANAGER TAB ---------------- */
const BrandsTab: React.FC<{
  brands: Brand[];
  products: Product[];
  onNotify: (msg: string) => void;
}> = ({ brands, products, onNotify }) => {
  const [editingBrand, setEditingBrand] = useState<Partial<Brand> | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 400, 400, 0.9);
        setEditingBrand((prev) => ({ ...prev, logo: compressed }));
        onNotify("Brand logo compressed & uploaded!");
      } catch {
        alert("Failed to process brand logo.");
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBrand?.name) {
      alert("Brand name is required!");
      return;
    }

    const brandToSave: Brand = {
      id: editingBrand.id || editingBrand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name: editingBrand.name,
      logo: editingBrand.logo || "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=300&q=80",
      tagline: editingBrand.tagline || "Professional Beauty Brand",
      description: editingBrand.description || "",
      country: editingBrand.country || "Global",
      authenticSeal: editingBrand.authenticSeal !== false,
      featuredProductCount: editingBrand.featuredProductCount || 10
    };

    await saveBrand(brandToSave);
    setEditingBrand(null);
    onNotify("Brand saved!");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this brand?")) {
      await deleteBrand(id);
      onNotify("Brand deleted.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Manage Official Brands</h2>
          <p className="text-xs text-gray-500">Add authentic partner brands & upload custom logos.</p>
        </div>

        <button
          onClick={() =>
            setEditingBrand({
              name: "",
              tagline: "",
              description: "",
              country: "France",
              authenticSeal: true
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Brand</span>
        </button>
      </div>

      {editingBrand && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 shadow-md border-2 border-rose-500 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <h3 className="text-base font-extrabold text-gray-900">
              {editingBrand.id ? "Edit Brand" : "Add Brand"}
            </h3>
            <button type="button" onClick={() => setEditingBrand(null)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Brand Name</label>
              <input
                type="text"
                value={editingBrand.name || ""}
                onChange={(e) => setEditingBrand({ ...editingBrand, name: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Tagline</label>
              <input
                type="text"
                value={editingBrand.tagline || ""}
                onChange={(e) => setEditingBrand({ ...editingBrand, tagline: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Country of Origin</label>
              <input
                type="text"
                value={editingBrand.country || ""}
                onChange={(e) => setEditingBrand({ ...editingBrand, country: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Brand Logo Image URL</label>
              <input
                type="text"
                value={editingBrand.logo || ""}
                onChange={(e) => setEditingBrand({ ...editingBrand, logo: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium mb-2"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-200 text-gray-800 text-xs font-semibold">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Logo File</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
            <button type="button" onClick={() => setEditingBrand(null)} className="px-4 py-2 rounded-xl bg-gray-200 text-xs font-bold">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center gap-1">
              <Save className="w-4 h-4" />
              <span>Save Brand</span>
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {brands.map((b) => (
          <div key={b.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div>
              <img src={b.logo} alt={b.name} className="w-16 h-16 object-cover rounded-xl border bg-gray-50 mb-3" />
              <h3 className="text-sm font-bold text-gray-900">{b.name}</h3>
              <p className="text-xs text-rose-600 font-semibold">{b.tagline}</p>
              <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">{b.description}</p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-2 border-t border-gray-100">
              <button onClick={() => setEditingBrand(b)} className="text-xs font-bold text-gray-700 hover:text-rose-600">
                Edit
              </button>
              <button onClick={() => handleDelete(b.id)} className="text-xs font-bold text-rose-600 hover:text-rose-800">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- VIDEOS MANAGER TAB ---------------- */
const PRESET_SAMPLE_VIDEOS = [
  {
    title: "Salon Keratin & Blowout Masterclass",
    url: "https://assets.mixkit.co/videos/preview/mixkit-hairdresser-styling-a-womans-hair-41529-large.mp4",
    category: "haircare",
  },
  {
    title: "Professional Hair Drying & Volume Tutorial",
    url: "https://assets.mixkit.co/videos/preview/mixkit-woman-drying-her-hair-with-a-hairdryer-41530-large.mp4",
    category: "styling-tools",
  },
  {
    title: "Silky Hair Brushing & Bond Treatment",
    url: "https://assets.mixkit.co/videos/preview/mixkit-hairdresser-brushing-a-womans-hair-41527-large.mp4",
    category: "treatments",
  },
  {
    title: "Luxury Skin & Makeup Glow Application",
    url: "https://assets.mixkit.co/videos/preview/mixkit-woman-applying-makeup-with-a-brush-41536-large.mp4",
    category: "skincare",
  },
];

const AdminVideoCard: React.FC<{
  video: VideoItem;
  products: Product[];
  onEdit: () => void;
  onDelete: () => void;
}> = ({ video, products, onEdit, onDelete }) => {
  const [resolvedUrl, setResolvedUrl] = useState<string>(video.videoUrl);

  useEffect(() => {
    let isMounted = true;
    resolveVideoUrl(video.videoUrl).then((url) => {
      if (isMounted) setResolvedUrl(url);
    });
    return () => {
      isMounted = false;
    };
  }, [video.videoUrl]);

  const linkedProduct = products.find((p) => p.id === video.linkedProductId);

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <div className="relative h-48 bg-black rounded-xl overflow-hidden mb-3 group">
          <video
            src={resolvedUrl}
            controls
            playsInline
            className="w-full h-full object-cover"
          />
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-bold uppercase pointer-events-none shadow">
            {video.category || "Reel"}
          </span>
          {video.videoUrl.startsWith("idb://") && (
            <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/70 text-emerald-400 text-[9px] font-semibold">
              Stored Locally (IDB)
            </span>
          )}
        </div>
        <h3 className="text-xs font-bold text-gray-900 truncate">{video.title}</h3>
        {linkedProduct ? (
          <p className="text-[10px] text-gray-500 mt-0.5 truncate">
            Linked Product: <span className="font-semibold text-rose-600">{linkedProduct.name}</span>
          </p>
        ) : (
          <p className="text-[10px] text-gray-400 mt-0.5">No product linked</p>
        )}
      </div>

      <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
        <button
          onClick={onEdit}
          className="text-xs font-bold text-gray-700 hover:text-rose-600 flex items-center gap-1"
        >
          <Edit className="w-3.5 h-3.5" />
          <span>Edit</span>
        </button>
        <button
          onClick={onDelete}
          className="text-xs font-bold text-rose-600 hover:text-rose-800 flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

const VideosTab: React.FC<{
  videos: VideoItem[];
  products: Product[];
  categories: CategoryItem[];
  onNotify: (msg: string) => void;
}> = ({ videos, products, categories, onNotify }) => {
  const [editingVideo, setEditingVideo] = useState<Partial<VideoItem> | null>(null);
  const [previewStreamUrl, setPreviewStreamUrl] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  // When editingVideo changes, resolve video URL for preview
  useEffect(() => {
    if (editingVideo?.videoUrl) {
      resolveVideoUrl(editingVideo.videoUrl).then((url) => {
        setPreviewStreamUrl(url);
      });
    } else {
      setPreviewStreamUrl("");
    }
  }, [editingVideo?.videoUrl]);

  const handleVideoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadStatus("Saving video to local browser storage...");
    try {
      const videoId = editingVideo?.id || `v_${Date.now()}`;
      await storeVideoFile(videoId, file);
      
      const localIdbUrl = `idb://${videoId}`;
      const objectUrl = URL.createObjectURL(file);
      setPreviewStreamUrl(objectUrl);
      setEditingVideo((prev) => ({
        ...prev,
        id: videoId,
        videoUrl: localIdbUrl
      }));
      setUploadStatus("Video uploaded successfully!");
      setTimeout(() => setUploadStatus(null), 3000);
      onNotify("Video file stored locally in high definition!");
    } catch (err: any) {
      alert("Failed to process video file. Please try a smaller video or direct URL.");
      setUploadStatus(null);
    }
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const compressedThumbnail = await compressImage(file, 400, 600, 0.85);
      setEditingVideo((prev) => ({ ...prev, thumbnailUrl: compressedThumbnail }));
      onNotify("Thumbnail uploaded!");
    } catch (err) {
      alert("Failed to process thumbnail.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo?.title?.trim() || !editingVideo?.videoUrl?.trim()) {
      alert("Video title and Video MP4 URL or uploaded file are required!");
      return;
    }

    setIsSaving(true);
    try {
      const videoToSave: VideoItem = {
        id: editingVideo.id || `v_${Date.now()}`,
        title: editingVideo.title.trim(),
        videoUrl: editingVideo.videoUrl.trim(),
        thumbnailUrl: editingVideo.thumbnailUrl || "",
        category: (editingVideo.category as any) || "haircare",
        linkedProductId: editingVideo.linkedProductId || "",
        active: editingVideo.active !== false,
        order: editingVideo.order || videos.length + 1
      };

      await saveVideo(videoToSave);
      setEditingVideo(null);
      onNotify("Video reel saved permanently to Firestore!");
    } catch (err: any) {
      alert("Failed to save video: " + (err.message || "Please check Firestore limits"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this video reel?")) {
      try {
        await deleteVideo(id);
        onNotify("Video reel deleted.");
      } catch (err: any) {
        alert("Failed to delete video: " + err.message);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <Film className="w-5 h-5 text-rose-600" />
            Slideable Video Reels Manager
          </h2>
          <p className="text-xs text-gray-500">
            Upload HD video files or MP4 links, attach shop products, and feature on storefront.
          </p>
        </div>

        <button
          onClick={() =>
            setEditingVideo({
              id: `v_${Date.now()}`,
              title: "",
              videoUrl: "",
              thumbnailUrl: "",
              category: "haircare",
              linkedProductId: products[0]?.id || "",
              active: true
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-md self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Video Reel</span>
        </button>
      </div>

      {editingVideo && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 shadow-xl border-2 border-rose-500 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              <Video className="w-4 h-4 text-rose-600" />
              {editingVideo.id ? "Edit Video Reel" : "Upload Video Reel"}
            </h3>
            <button
              type="button"
              onClick={() => setEditingVideo(null)}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-700 mb-1">Reel Title</label>
              <input
                type="text"
                value={editingVideo.title || ""}
                onChange={(e) => setEditingVideo({ ...editingVideo, title: e.target.value })}
                placeholder="e.g. Keratin Bond Repair Salon Blowout Tutorial"
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Category Channel</label>
              <select
                value={editingVideo.category || "haircare"}
                onChange={(e) => setEditingVideo({ ...editingVideo, category: e.target.value as any })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              >
                <option value="haircare">Haircare</option>
                <option value="styling-tools">Styling Tools</option>
                <option value="skincare">Skincare & Glow</option>
                <option value="treatments">Salon Treatments</option>
                <option value="makeup">Makeup & Cosmetics</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Linked Shop Product</label>
              <select
                value={editingVideo.linkedProductId || ""}
                onChange={(e) => setEditingVideo({ ...editingVideo, linkedProductId: e.target.value })}
                className="w-full px-3.5 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              >
                <option value="">No Linked Product</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (₹{p.price}) - {p.brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Video File / URL Input */}
            <div className="md:col-span-2 space-y-2">
              <label className="block text-xs font-bold text-gray-700">Video Source (Upload File or Enter URL)</label>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-md shrink-0">
                  <Upload className="w-4 h-4" />
                  <span>Upload Video MP4/WebM File</span>
                  <input type="file" accept="video/*" onChange={handleVideoFileUpload} className="hidden" />
                </label>
                <input
                  type="text"
                  value={editingVideo.videoUrl || ""}
                  onChange={(e) => setEditingVideo({ ...editingVideo, videoUrl: e.target.value })}
                  placeholder="Or enter direct MP4 video link (https://...mp4)"
                  className="flex-1 px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                />
              </div>
              {uploadStatus && (
                <p className="text-xs text-emerald-600 font-bold animate-pulse">{uploadStatus}</p>
              )}

              {/* Quick Pick Sample Preset Videos */}
              <div className="pt-2">
                <p className="text-[11px] text-gray-500 font-semibold mb-1">Or Pick a Sample HD Salon Reel:</p>
                <div className="flex flex-wrap gap-2">
                  {PRESET_SAMPLE_VIDEOS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setEditingVideo({
                          ...editingVideo,
                          title: editingVideo.title || preset.title,
                          videoUrl: preset.url,
                          category: preset.category as any,
                        });
                      }}
                      className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 border border-gray-200 text-gray-700 font-medium transition-colors"
                    >
                      + {preset.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video Preview */}
          {previewStreamUrl && (
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs font-bold text-gray-700 mb-2">Live Video Playback Preview:</p>
              <div className="max-w-xs h-56 bg-black rounded-xl overflow-hidden border shadow-inner">
                <video
                  src={previewStreamUrl}
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={() => setEditingVideo(null)}
              className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-xs font-bold text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? "Saving..." : "Save Reel to Firestore"}</span>
            </button>
          </div>
        </form>
      )}

      {/* Videos List Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {videos.map((v) => (
          <AdminVideoCard
            key={v.id}
            video={v}
            products={products}
            onEdit={() => setEditingVideo(v)}
            onDelete={() => handleDelete(v.id)}
          />
        ))}
      </div>
    </div>
  );
};

const OrdersTab = ({
  orders,
  onNotify
}: {
  orders: Order[];
  onNotify: (msg: string) => void;
}) => {
  const [updating, setUpdating] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    setUpdating(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      onNotify(`Order ${orderId} updated to ${newStatus.toUpperCase()}`);
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (e) {
      onNotify("Failed to update status");
    }
    setUpdating(null);
  };

  const filteredOrders = orders.filter((o) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerDetails.name.toLowerCase().includes(q) ||
      o.customerDetails.phone.includes(q) ||
      (o.utrNumber && o.utrNumber.toLowerCase().includes(q));

    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const paidCount = orders.filter((o) => o.status === "paid" || o.status === "processing" || o.status === "shipped" || o.status === "delivered").length;
  const pendingCount = orders.filter((o) => o.status === "pending_payment").length;

  return (
    <div className="space-y-6">
      {/* Tab Header & Realtime Pulse */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-rose-600" />
            Customer Purchases & Real-Time Orders
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time live synchronized orders, UPI transaction UTRs, and customer delivery info.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Live Sync Active ({orders.length} Total)</span>
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Orders</p>
          <p className="text-2xl font-black text-gray-900 mt-1">{orders.length}</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Revenue</p>
          <p className="text-2xl font-black text-emerald-600 mt-1">₹{totalRevenue.toLocaleString("en-IN")}</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Paid / Confirmed</p>
          <p className="text-2xl font-black text-indigo-600 mt-1">{paidCount}</p>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Pending Payment</p>
          <p className="text-2xl font-black text-amber-600 mt-1">{pendingCount}</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Order ID, Customer Name, Phone, or UTR number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="pending_payment">Pending Payment</option>
          <option value="paid">Paid</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-16 text-center text-gray-500 space-y-2">
            <ShoppingCart className="w-10 h-10 text-gray-300 mx-auto" />
            <p className="font-bold text-gray-900 text-sm">No orders matching your criteria</p>
            <p className="text-xs text-gray-400">Try changing your search query or status filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-500 text-[10px] uppercase tracking-wider font-extrabold border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Order ID & Date</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Payment & UTR</th>
                  <th className="px-6 py-4">Items Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-extrabold text-gray-900 text-xs">#{order.id}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 text-xs">{order.customerDetails.name}</div>
                      <div className="text-xs text-rose-600 font-medium">{order.customerDetails.phone}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">
                        {order.customerDetails.city}, {order.customerDetails.state}
                        {order.customerDetails.customerType === "salon_pro" && " • Salon Pro"}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="font-extrabold text-gray-900 text-xs">
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-gray-500 font-mono mt-0.5">
                        {order.utrNumber ? (
                          <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200 font-bold">
                            UTR: {order.utrNumber}
                          </span>
                        ) : (
                          <span className="text-gray-400">UPI: {order.upiIdPaid || "6363250118@ybl"}</span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-xs text-gray-700 font-semibold">
                        {order.items.length} {order.items.length === 1 ? "item" : "items"}
                      </div>
                      <div className="text-[10px] text-gray-400 truncate max-w-[160px]">
                        {order.items.map(i => i.product.name).join(", ")}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                        order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800 border-indigo-200' :
                        order.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' :
                        order.status === 'cancelled' ? 'bg-rose-100 text-rose-800 border-rose-200' :
                        'bg-amber-100 text-amber-800 border-amber-200'
                      }`}>
                        {order.status.replace("_", " ")}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-lg transition-colors"
                      >
                        Details
                      </button>

                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                        disabled={updating === order.id}
                        className="text-xs font-bold px-2 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                      >
                        <option value="pending_payment">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detailed Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6 relative animate-in zoom-in-95 duration-200">
            
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">Order Full Details</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-extrabold uppercase border border-emerald-200">
                  {selectedOrder.status.replace("_", " ")}
                </span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mt-1">
                Order #{selectedOrder.id}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Placed on {new Date(selectedOrder.createdAt).toLocaleString('en-IN')}
              </p>
            </div>

            {/* Customer & Address Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1.5">
                <p className="font-extrabold text-gray-900 uppercase text-[10px] tracking-wider text-rose-600">Customer Info</p>
                <p className="font-bold text-gray-900 text-sm">{selectedOrder.customerDetails.name}</p>
                <p className="text-gray-600">Phone: <strong>{selectedOrder.customerDetails.phone}</strong></p>
                {selectedOrder.customerDetails.email && (
                  <p className="text-gray-600">Email: {selectedOrder.customerDetails.email}</p>
                )}
                <p className="text-gray-600 capitalize">Type: {selectedOrder.customerDetails.customerType}</p>
                {selectedOrder.customerDetails.salonName && (
                  <p className="text-gray-900 font-bold">Salon: {selectedOrder.customerDetails.salonName}</p>
                )}
                {selectedOrder.customerDetails.gstNumber && (
                  <p className="text-gray-700 font-mono">GST: {selectedOrder.customerDetails.gstNumber}</p>
                )}
              </div>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1.5">
                <p className="font-extrabold text-gray-900 uppercase text-[10px] tracking-wider text-rose-600">Delivery Address</p>
                <p className="text-gray-800 font-medium leading-relaxed">
                  {selectedOrder.customerDetails.address}
                </p>
                <p className="text-gray-800 font-bold">
                  {selectedOrder.customerDetails.city}, {selectedOrder.customerDetails.state} - {selectedOrder.customerDetails.pincode}
                </p>
                {selectedOrder.customerDetails.orderNotes && (
                  <p className="text-gray-500 italic mt-2">Notes: "{selectedOrder.customerDetails.orderNotes}"</p>
                )}
              </div>
            </div>

            {/* Payment & UTR Information */}
            <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-xs space-y-2">
              <p className="font-extrabold text-emerald-900 uppercase text-[10px] tracking-wider">UPI Payment Verification Data</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-emerald-700 text-[10px] block font-bold">Amount Paid</span>
                  <span className="text-base font-black text-gray-900">₹{selectedOrder.totalAmount.toLocaleString("en-IN")}</span>
                </div>
                <div>
                  <span className="text-emerald-700 text-[10px] block font-bold">Payee UPI ID</span>
                  <span className="font-mono font-bold text-gray-900">{selectedOrder.upiIdPaid || "6363250118@ybl"}</span>
                </div>
                <div>
                  <span className="text-emerald-700 text-[10px] block font-bold">UPI UTR / Reference ID</span>
                  <span className="font-mono font-black text-rose-600 bg-white px-2 py-0.5 rounded border border-rose-200 inline-block">
                    {selectedOrder.utrNumber || "Verified via Gateway"}
                  </span>
                </div>
              </div>
            </div>

            {/* Ordered Items List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ordered Products ({selectedOrder.items.length}):</h4>
              <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden">
                {selectedOrder.items.map((item, idx) => {
                  const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
                  return (
                    <div key={idx} className="p-3 bg-white flex items-center gap-3 text-xs">
                      <img
                        src={item.product.image || (item.product.galleryImages && item.product.galleryImages[0])}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-lg object-cover border border-gray-100 bg-gray-50 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 truncate">{item.product.name}</p>
                        {item.selectedVariant && (
                          <span className="text-[10px] text-gray-500 font-medium">Variant: {item.selectedVariant.name} • </span>
                        )}
                        <span className="text-[10px] text-gray-500">Qty: {item.quantity} × ₹{price.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="text-right font-black text-gray-900">
                        ₹{(price * item.quantity).toLocaleString("en-IN")}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-100">
              <a
                href={`https://wa.me/${selectedOrder.customerDetails.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Hello ${selectedOrder.customerDetails.name}, this is TISFY SHOP regarding your Order #${selectedOrder.id}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Customer on WhatsApp</span>
              </a>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-gray-600">Update Status:</span>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => handleStatusChange(selectedOrder.id, e.target.value as any)}
                  className="text-xs font-bold px-3 py-2 border-2 border-rose-600 text-gray-900 rounded-xl focus:outline-none bg-white"
                >
                  <option value="pending_payment">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
