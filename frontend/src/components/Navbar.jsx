import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Sparkles,
  User,
  LogOut,
  Package,
  ShieldCheck,
  Menu,
  X,
  UtensilsCrossed,
  Store,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/products?search=${encodeURIComponent(q)}`);
      setMobileOpen(false);
    } else {
      navigate("/products");
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast("Signed out. See you soon!", "info");
    navigate("/");
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-sm font-semibold transition-all inline-flex items-center gap-1.5 ${
      isActive
        ? "bg-[#1A1523] text-white shadow-sm"
        : "text-[#1A1523]/75 hover:text-[#FF5A36] hover:bg-[#FF5A36]/8"
    }`;

  return (
    <header className="sticky top-0 z-50 glass-bar border-b border-[#1A1523]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-2xl gradient-brand flex items-center justify-center shadow-lg shadow-[#FF5A36]/30 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="leading-none">
              <span className="font-display font-extrabold text-xl tracking-tight text-[#1A1523]">
                Zest<span className="text-[#FF5A36]">Cart</span>
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#1A1523]/45 mt-0.5">
                Mart &amp; Kitchen
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              <Store className="w-3.5 h-3.5" />
              Shop All
            </NavLink>
            <NavLink to="/restaurants" className={navLinkClass}>
              <UtensilsCrossed className="w-3.5 h-3.5" />
              Restaurants
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/my-orders" className={navLinkClass}>
                <Package className="w-3.5 h-3.5" />
                Orders
              </NavLink>
            )}
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-full text-sm font-semibold transition-all inline-flex items-center gap-1.5 ${
                    isActive
                      ? "gradient-berry text-white shadow-md"
                      : "bg-[#7C3AED]/10 text-[#7C3AED] hover:bg-[#7C3AED]/20"
                  }`
                }
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </NavLink>
            )}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xs relative">
            <Search className="w-4 h-4 text-[#1A1523]/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pizza, ramen, gadgets..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#1A1523]/10 text-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10 transition-all placeholder:text-[#1A1523]/35"
            />
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full btn-coral font-semibold text-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#FF5A36] text-xs font-extrabold flex items-center justify-center shadow-sm">
                  {itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2 pl-1">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#1A1523]/10">
                  <div className="w-7 h-7 rounded-full gradient-fresh text-white text-xs font-bold flex items-center justify-center">
                    {(user?.first_name || user?.username || "U").charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-[#1A1523] max-w-[100px] truncate">
                    {user?.first_name || user?.username}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Log out"
                  className="p-2.5 rounded-full bg-white border border-[#1A1523]/10 text-[#1A1523]/70 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-full text-sm font-semibold text-[#1A1523] hover:bg-[#1A1523]/6 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full text-sm font-semibold btn-ink"
                >
                  Sign up
                </Link>
              </div>
            )}

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-full bg-white border border-[#1A1523]/10 text-[#1A1523]"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1A1523]/8 bg-[#FFFBF5] px-4 py-4 space-y-3 animate-enter">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-4 h-4 text-[#1A1523]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes & products..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
            />
          </form>
          <div className="flex flex-col gap-1">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              <Store className="w-4 h-4" /> Shop All
            </NavLink>
            <NavLink to="/restaurants" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              <UtensilsCrossed className="w-4 h-4" /> Restaurants
            </NavLink>
            {isAuthenticated && (
              <NavLink to="/my-orders" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                <Package className="w-4 h-4" /> My Orders
              </NavLink>
            )}
            {isAdmin && (
              <NavLink to="/admin" onClick={() => setMobileOpen(false)} className={navLinkClass}>
                <ShieldCheck className="w-4 h-4" /> Admin Panel
              </NavLink>
            )}
          </div>
          <div className="pt-3 border-t border-[#1A1523]/10 flex gap-2">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full py-2.5 rounded-2xl bg-rose-50 text-rose-600 font-semibold text-sm flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign out ({user?.username})
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2.5 rounded-2xl bg-white border border-[#1A1523]/15 text-center font-semibold text-sm"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2.5 rounded-2xl btn-ink text-center font-semibold text-sm flex items-center justify-center gap-1.5"
                >
                  <User className="w-4 h-4" /> Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
