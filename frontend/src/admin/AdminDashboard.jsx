import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Tag,
  UtensilsCrossed,
  ShoppingBag,
  Package,
  Users,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { orderService } from "../services/orderService";
import { formatPrice } from "../services/api";
import ManageCategories from "./ManageCategories";
import ManageRestaurants from "./ManageRestaurants";
import ManageProducts from "./ManageProducts";
import ManageOrders from "./ManageOrders";
import ManageUsers from "./ManageUsers";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products & Menus", icon: ShoppingBag },
  { id: "restaurants", label: "Restaurants", icon: UtensilsCrossed },
  { id: "categories", label: "Categories", icon: Tag },
  { id: "orders", label: "Orders", icon: Package },
  { id: "users", label: "Users", icon: Users },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await orderService.getAdminStats();
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "overview") {
      loadStats();
    }
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="rounded-[2rem] bg-[#1A1523] text-white p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#FF5A36]/30 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -bottom-20 w-56 h-56 rounded-full bg-[#7C3AED]/30 blur-3xl pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#FFB703] text-xs font-extrabold uppercase tracking-wider mb-2">
              ZestCart Control Room
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Admin Panel</h1>
            <p className="text-sm text-white/70 mt-1">
              Add, edit, or delete products, restaurant menus, categories, orders &amp; users in real time.
            </p>
          </div>
          <a
            href="http://127.0.0.1:8000/django-admin/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors shrink-0 self-start sm:self-auto"
          >
            Django Admin <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0 transition-all cursor-pointer ${
                active
                  ? "gradient-brand text-white shadow-lg shadow-[#FF5A36]/25"
                  : "bg-white text-[#1A1523]/70 border border-[#1A1523]/10 hover:border-[#FF5A36]"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active View */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-enter">
          {loading || !stats ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#FF5A36]" />
            </div>
          ) : (
            <>
              {/* KPI Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Total Revenue",
                    value: formatPrice(stats.total_revenue),
                    sub: `${stats.delivered_orders} delivered`,
                    icon: IndianRupee,
                    gradient: "from-[#FF5A36] to-[#FF8A2B]",
                  },
                  {
                    label: "Total Orders",
                    value: stats.total_orders,
                    sub: `${stats.pending_orders} pending action`,
                    icon: Package,
                    gradient: "from-[#7C3AED] to-[#EC4899]",
                  },
                  {
                    label: "Catalog Items",
                    value: stats.total_products + stats.total_menu_items,
                    sub: `${stats.total_products} mart · ${stats.total_menu_items} dishes`,
                    icon: ShoppingBag,
                    gradient: "from-[#059669] to-[#10B981]",
                  },
                  {
                    label: "Restaurants & Users",
                    value: `${stats.total_restaurants} / ${stats.total_users}`,
                    sub: `${stats.total_categories} categories live`,
                    icon: TrendingUp,
                    gradient: "from-[#0EA5E9] to-[#6366F1]",
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className={`rounded-3xl p-5 text-white bg-gradient-to-br ${kpi.gradient} shadow-lg`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                          {kpi.label}
                        </p>
                        <p className="font-display font-extrabold text-3xl mt-1.5">{kpi.value}</p>
                        <p className="text-xs text-white/85 mt-1">{kpi.sub}</p>
                      </div>
                      <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                        <kpi.icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                {/* Recent Orders */}
                <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display font-extrabold text-xl">Recent Orders</h2>
                    <button
                      onClick={() => setActiveTab("orders")}
                      className="text-xs font-bold text-[#FF5A36] hover:underline cursor-pointer"
                    >
                      Manage all →
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs uppercase tracking-wider text-[#1A1523]/45 border-b border-[#1A1523]/8">
                          <th className="pb-3">Order</th>
                          <th className="pb-3">Customer</th>
                          <th className="pb-3">Payment</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1A1523]/6">
                        {stats.recent_orders.map((o) => (
                          <tr key={o.id} className="hover:bg-[#FFFBF5]">
                            <td className="py-3 font-bold text-[#1A1523]">{o.order_number}</td>
                            <td className="py-3 text-[#1A1523]/75">{o.full_name}</td>
                            <td className="py-3 text-xs font-semibold text-emerald-700">{o.payment_method}</td>
                            <td className="py-3">
                              <span className="px-2.5 py-1 rounded-full bg-[#FFF2E6] text-[#E04422] text-xs font-bold capitalize">
                                {o.status.replace(/_/g, " ")}
                              </span>
                            </td>
                            <td className="py-3 text-right font-extrabold">{formatPrice(o.total)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Low Stock Alerts & Quick Actions */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm">
                    <h2 className="font-display font-extrabold text-lg flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-amber-500" /> Low Stock Watch
                    </h2>
                    {stats.low_stock_products.length === 0 ? (
                      <p className="text-xs text-emerald-600 font-semibold">All items are well stocked!</p>
                    ) : (
                      <div className="space-y-2.5">
                        {stats.low_stock_products.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center justify-between p-3 rounded-2xl bg-amber-50 border border-amber-200/70"
                          >
                            <span className="text-xs font-bold text-[#1A1523] truncate pr-2">{p.name}</span>
                            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-extrabold shrink-0">
                              {p.stock} left
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm space-y-2.5">
                    <h2 className="font-display font-extrabold text-lg mb-2">Quick Actions</h2>
                    <button
                      onClick={() => setActiveTab("products")}
                      className="w-full py-2.5 rounded-2xl btn-coral text-xs font-bold cursor-pointer"
                    >
                      + Add Product / Dish
                    </button>
                    <button
                      onClick={() => setActiveTab("restaurants")}
                      className="w-full py-2.5 rounded-2xl btn-ink text-xs font-bold cursor-pointer"
                    >
                      + Add Restaurant
                    </button>
                    <button
                      onClick={() => setActiveTab("categories")}
                      className="w-full py-2.5 rounded-2xl bg-[#F3E8FF] text-[#7C3AED] hover:bg-[#E9D5FF] text-xs font-bold transition-colors cursor-pointer"
                    >
                      + Add Category
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === "products" && <ManageProducts />}
      {activeTab === "restaurants" && <ManageRestaurants />}
      {activeTab === "categories" && <ManageCategories />}
      {activeTab === "orders" && <ManageOrders />}
      {activeTab === "users" && <ManageUsers />}
    </div>
  );
}
