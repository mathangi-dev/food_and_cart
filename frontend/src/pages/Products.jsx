import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, Store, UtensilsCrossed, Sparkles, X } from "lucide-react";
import { productService } from "../services/productService";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const type = searchParams.get("type") || "all";
  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "featured";
  const veg = searchParams.get("veg") || "";
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    productService.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const params = { sort };
        if (type !== "all") params.type = type;
        if (category) params.category = category;
        if (search) params.search = search;
        if (veg === "true") params.veg = "true";
        const data = await productService.getProducts(params);
        setItems(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [type, category, search, sort, veg]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam("search", searchInput.trim());
  };

  const clearFilters = () => {
    setSearchInput("");
    setSearchParams({});
  };

  const visibleCategories =
    type === "all" ? categories : categories.filter((c) => c.category_type === type);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="rounded-[2rem] gradient-hero border border-[#FF5A36]/12 p-7 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
            <Sparkles className="w-3.5 h-3.5" /> Live MySQL Catalog
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1.5">
            {type === "product"
              ? "Mart Products"
              : type === "food"
              ? "Restaurant Menus"
              : "All Products & Dishes"}
          </h1>
          <p className="text-sm text-[#1A1523]/65 mt-2">
            Showing <strong className="text-[#1A1523]">{items.length}</strong> fresh items ready for Cash on Delivery.
          </p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="w-full md:w-80 relative">
          <Search className="w-4 h-4 text-[#1A1523]/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search burgers, coffee, shoes..."
            className="w-full pl-11 pr-20 py-3 rounded-full bg-white border border-[#1A1523]/12 text-sm shadow-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full btn-coral text-xs font-bold cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Type Switcher */}
        <div className="inline-flex p-1.5 rounded-full bg-white border border-[#1A1523]/10 shadow-sm w-fit">
          {[
            { value: "all", label: "Everything", icon: Sparkles },
            { value: "product", label: "Mart Products", icon: Store },
            { value: "food", label: "Restaurant Food", icon: UtensilsCrossed },
          ].map((tab) => {
            const active = type === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  if (tab.value === "all") next.delete("type");
                  else next.set("type", tab.value);
                  next.delete("category");
                  setSearchParams(next);
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active ? "bg-[#1A1523] text-white shadow-sm" : "text-[#1A1523]/65 hover:text-[#1A1523]"
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right filters */}
        <div className="flex flex-wrap items-center gap-3">
          {type !== "product" && (
            <button
              onClick={() => updateParam("veg", veg === "true" ? "" : "true")}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                veg === "true"
                  ? "bg-emerald-500 text-white border-emerald-500 shadow-sm"
                  : "bg-white text-[#1A1523]/75 border-[#1A1523]/12 hover:border-emerald-400"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-current" />
              Pure Veg Only
            </button>
          )}

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#1A1523]/12">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#1A1523]/50" />
            <select
              value={sort}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="text-xs sm:text-sm font-semibold bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="newest">Newest Drops</option>
            </select>
          </div>

          {(type !== "all" || category || search || veg) && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => updateParam("category", "")}
          className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 border transition-all cursor-pointer ${
            !category
              ? "bg-[#FF5A36] text-white border-[#FF5A36] shadow-sm"
              : "bg-white text-[#1A1523]/70 border-[#1A1523]/10 hover:border-[#FF5A36]"
          }`}
        >
          All Categories
        </button>
        {visibleCategories.map((cat) => {
          const active = category === cat.slug || category === String(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => updateParam("category", cat.slug)}
              className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 border transition-all cursor-pointer ${
                active
                  ? "text-white border-transparent shadow-sm"
                  : "bg-white text-[#1A1523]/75 border-[#1A1523]/10 hover:border-[#1A1523]/30"
              }`}
              style={active ? { backgroundColor: cat.color || "#FF5A36" } : undefined}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-96 rounded-3xl bg-white animate-pulse border border-[#1A1523]/5" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[2rem] border border-[#1A1523]/8">
          <div className="w-16 h-16 rounded-3xl bg-[#FFF0EB] text-[#FF5A36] flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-display font-bold text-xl text-[#1A1523]">No matching items found</h3>
          <p className="text-sm text-[#1A1523]/60 mt-1 mb-6">
            Try clearing a filter or searching for another dish or product.
          </p>
          <button onClick={clearFilters} className="px-6 py-2.5 rounded-full btn-coral font-bold text-sm cursor-pointer">
            Show Everything
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}
