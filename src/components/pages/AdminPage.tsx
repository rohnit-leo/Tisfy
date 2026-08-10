import React, { useState, useEffect } from "react";
import {
  Product,
  Brand,
  CategoryItem,
  BannerItem,
  VideoItem,
  ProductCategory,
  Order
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
  updateOrderStatus
} from "../../services/firestoreService";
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
  AlertCircle
} from "lucide-react";

interface AdminPageProps {
  products: Product[];
  categories: CategoryItem[];
  brands: Brand[];
  banners: BannerItem[];
  videos: VideoItem[];
  setActiveView: (view: any) => void;
}

type AdminTab = "dashboard" | "banners" | "categories" | "products" | "brands" | "videos" | "orders";

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  categories,
  brands,
  banners,
  videos,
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
    setTimeout(() => setStatusMessage(null), 3000);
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
            <p className="text-xs text-gray-400">Manage real-time catalog, banners, categories, products & video reels</p>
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
          <CheckCircle2 className="w-4 h-4" />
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

          {activeTab === "dashboard" && (
            <DashboardTab
              products={products}
              categories={categories}
              brands={brands}
              banners={banners}
              videos={videos}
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
  setActiveTab: (tab: AdminTab) => void;
}> = ({ products, categories, brands, banners, videos, setActiveTab }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-extrabold text-gray-900 mb-1">CRM Store Overview</h2>
        <p className="text-xs text-gray-500">Real-time statistics & quick control shortcuts.</p>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
          <div
            onClick={() => setActiveTab("products")}
            className="p-4 rounded-xl bg-rose-50 border border-rose-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-rose-600 mb-2">
              <Package className="w-5 h-5" />
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <p className="text-2xl font-black text-gray-900">{products.length}</p>
            <p className="text-xs font-semibold text-rose-800">Total Products</p>
          </div>

          <div
            onClick={() => setActiveTab("banners")}
            className="p-4 rounded-xl bg-purple-50 border border-purple-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-purple-600 mb-2">
              <ImageIcon className="w-5 h-5" />
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <p className="text-2xl font-black text-gray-900">{banners.length}</p>
            <p className="text-xs font-semibold text-purple-800">Active Banners</p>
          </div>

          <div
            onClick={() => setActiveTab("categories")}
            className="p-4 rounded-xl bg-blue-50 border border-blue-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-blue-600 mb-2">
              <FolderTree className="w-5 h-5" />
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <p className="text-2xl font-black text-gray-900">{categories.length}</p>
            <p className="text-xs font-semibold text-blue-800">Categories</p>
          </div>

          <div
            onClick={() => setActiveTab("brands")}
            className="p-4 rounded-xl bg-amber-50 border border-amber-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-amber-600 mb-2">
              <Award className="w-5 h-5" />
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <p className="text-2xl font-black text-gray-900">{brands.length}</p>
            <p className="text-xs font-semibold text-amber-800">Official Brands</p>
          </div>

          <div
            onClick={() => setActiveTab("videos")}
            className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 hover:shadow-md cursor-pointer transition-all"
          >
            <div className="flex items-center justify-between text-emerald-600 mb-2">
              <Video className="w-5 h-5" />
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <p className="text-2xl font-black text-gray-900">{videos.length}</p>
            <p className="text-xs font-semibold text-emerald-800">Video Reels</p>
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
                <img src={v.thumbnailUrl || v.videoUrl} alt={v.title} className="w-12 h-12 object-cover rounded-lg border bg-black" />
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

/* ---------------- BANNERS MANAGER TAB ---------------- */
const BannersTab: React.FC<{
  banners: BannerItem[];
  categories: CategoryItem[];
  products: Product[];
  brands: Brand[];
  onNotify: (msg: string) => void;
}> = ({ banners, categories, products, brands, onNotify }) => {
  const [editingBanner, setEditingBanner] = useState<Partial<BannerItem> | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingBanner((prev) => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: "coverImage" | "bannerImage") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingCategory((prev) => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct((prev) => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingBrand((prev) => ({ ...prev, logo: reader.result as string }));
      };
      reader.readAsDataURL(file);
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
const VideosTab: React.FC<{
  videos: VideoItem[];
  products: Product[];
  categories: CategoryItem[];
  onNotify: (msg: string) => void;
}> = ({ videos, products, categories, onNotify }) => {
  const [editingVideo, setEditingVideo] = useState<Partial<VideoItem> | null>(null);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingVideo((prev) => ({ ...prev, videoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo?.title || !editingVideo?.videoUrl) {
      alert("Video title and video URL are required!");
      return;
    }

    const videoToSave: VideoItem = {
      id: editingVideo.id || `v_${Date.now()}`,
      title: editingVideo.title,
      videoUrl: editingVideo.videoUrl,
      thumbnailUrl: editingVideo.thumbnailUrl || "",
      category: editingVideo.category || "haircare",
      linkedProductId: editingVideo.linkedProductId || "",
      active: editingVideo.active !== false,
      order: editingVideo.order || videos.length + 1
    };

    await saveVideo(videoToSave);
    setEditingVideo(null);
    onNotify("Video reel saved!");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete video reel?")) {
      await deleteVideo(id);
      onNotify("Video reel deleted.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Manage Slideable Video Reels</h2>
          <p className="text-xs text-gray-500">Upload video reels, attach shop products, and control play order.</p>
        </div>

        <button
          onClick={() =>
            setEditingVideo({
              title: "",
              videoUrl: "",
              thumbnailUrl: "",
              category: "haircare",
              linkedProductId: products[0]?.id || "",
              active: true
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Video Reel</span>
        </button>
      </div>

      {editingVideo && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 shadow-md border-2 border-rose-500 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <h3 className="text-base font-extrabold text-gray-900">
              {editingVideo.id ? "Edit Video Reel" : "Upload Video Reel"}
            </h3>
            <button type="button" onClick={() => setEditingVideo(null)} className="text-gray-400 hover:text-gray-600">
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
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Video MP4 File URL</label>
              <input
                type="text"
                value={editingVideo.videoUrl || ""}
                onChange={(e) => setEditingVideo({ ...editingVideo, videoUrl: e.target.value })}
                placeholder="https://...mp4"
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium mb-2"
              />
              <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-200 text-gray-800 text-xs font-semibold">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Video File</span>
                <input type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Linked Shop Product</label>
              <select
                value={editingVideo.linkedProductId || ""}
                onChange={(e) => setEditingVideo({ ...editingVideo, linkedProductId: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium"
              >
                <option value="">No Linked Product</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} (₹{p.price})</option>
                ))}
              </select>
            </div>
          </div>

          {editingVideo.videoUrl && (
            <div className="pt-2">
              <p className="text-xs font-bold text-gray-700 mb-1">Video Preview:</p>
              <div className="max-w-xs h-48 bg-black rounded-xl overflow-hidden border">
                <video src={editingVideo.videoUrl} controls className="w-full h-full object-contain" />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
            <button type="button" onClick={() => setEditingVideo(null)} className="px-4 py-2 rounded-xl bg-gray-200 text-xs font-bold">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center gap-1">
              <Save className="w-4 h-4" />
              <span>Save Reel</span>
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {videos.map((v) => (
          <div key={v.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div>
              <div className="relative h-48 bg-black rounded-xl overflow-hidden mb-3">
                <video src={v.videoUrl} controls className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-bold uppercase pointer-events-none">
                  {v.category || "Reel"}
                </span>
              </div>
              <h3 className="text-xs font-bold text-gray-900 truncate">{v.title}</h3>
              {v.linkedProductId && (
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Linked: <span className="font-semibold text-rose-600">{products.find(p => p.id === v.linkedProductId)?.name || v.linkedProductId}</span>
                </p>
              )}
            </div>

            <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
              <button onClick={() => setEditingVideo(v)} className="text-xs font-bold text-gray-700 hover:text-rose-600">
                Edit
              </button>
              <button onClick={() => handleDelete(v.id)} className="text-xs font-bold text-rose-600 hover:text-rose-800">
                Delete
              </button>
            </div>
          </div>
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

  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    setUpdating(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
      onNotify("Order status updated to " + newStatus);
    } catch (e) {
      onNotify("Failed to update status");
    }
    setUpdating(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-rose-600" />
          Real-time Orders Feed
        </h2>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {orders.length === 0 ? (
          <div className="p-12 text-center text-gray-500 text-sm">
            No orders found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-bold">
                <tr>
                  <th className="px-6 py-4">Order ID & Date</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Items</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{order.id}</div>
                      <div className="text-[10px] text-gray-500 mt-1">
                        {new Date(order.createdAt).toLocaleString('en-IN')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{order.customerDetails.name}</div>
                      <div className="text-xs text-gray-500">{order.customerDetails.phone}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5 truncate max-w-[150px]">
                        {order.customerDetails.city}, {order.customerDetails.state}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-gray-700">
                        {order.items.length} items
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-900">
                      ₹{order.totalAmount.toLocaleString('en-IN')}
                      <div className="text-[10px] text-gray-500 font-medium mt-0.5 uppercase">
                        {order.paymentMethod}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                        order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                        order.status === 'cancelled' ? 'bg-rose-100 text-rose-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as any)}
                        disabled={updating === order.id}
                        className="text-xs font-semibold px-2 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-rose-500 bg-white"
                      >
                        <option value="pending">Pending</option>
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
    </div>
  );
};
