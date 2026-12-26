import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Flame,
  Truck,
  Banknote,
  ShieldCheck,
  UtensilsCrossed,
  Store,
  Star,
  Clock,
} from "lucide-react";
import { productService } from "../services/productService";
import ProductCard from "../components/ProductCard";
import RestaurantCard from "../components/RestaurantCard";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [products, setProducts] = useState([]);
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHome = async () => {
      try {
        const [cats, rests, prods, foods] = await Promise.all([
          productService.getCategories(),
          productService.getRestaurants({ featured: "true" }),
          productService.getProducts({ type: "product", sort: "featured" }),
          productService.getProducts({ type: "food", sort: "featured" }),
        ]);
        setCategories(cats);
        setRestaurants(rests.slice(0, 4));
        setProducts(prods.slice(0, 4));
        setDishes(foods.slice(0, 4));
      } catch (err) {
        console.error("Failed loading home data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadHome();
  }, []);

  return (
    <div className="space-y-20 pb-8">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="gradient-hero rounded-[2.5rem] overflow-hidden border border-[#FF5A36]/12 shadow-xl shadow-[#FF5A36]/8 relative">
          <div className="grid lg:grid-cols-12 gap-8 items-center p-7 sm:p-10 lg:p-14">
            <div className="lg:col-span-6 space-y-6 animate-enter relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#FF5A36]/20 shadow-sm text-xs font-extrabold text-[#FF5A36] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                One Cart · Mart &amp; Restaurants
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#1A1523]">
                Crave Hot Plates.{" "}
                <span className="gradient-text">Shop Fresh Drops.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#1A1523]/70 leading-relaxed max-w-xl">
                Order wood-fired pizzas, spicy ramen, fresh organic produce &amp; curated tech — all in one joyful cart with{" "}
                <strong className="text-[#1A1523]">simple Cash on Delivery</strong>. No card needed.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-coral font-bold text-sm"
                >
                  <Store className="w-4 h-4" />
                  Explore All Items
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/restaurants"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#1A1523] border border-[#1A1523]/12 font-bold text-sm hover:border-[#FF5A36] hover:text-[#FF5A36] shadow-sm transition-all"
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#FF5A36]" />
                  Browse Restaurants
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 max-w-md border-t border-[#1A1523]/10">
                <div>
                  <p className="font-display font-extrabold text-2xl text-[#1A1523]">20+</p>
                  <p className="text-xs text-[#1A1523]/55 font-medium">Products &amp; Dishes</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl text-[#FF5A36]">25m</p>
                  <p className="text-xs text-[#1A1523]/55 font-medium">Avg. Kitchen ETA</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl text-[#10B981]">COD</p>
                  <p className="text-xs text-[#1A1523]/55 font-medium">Pay on Delivery</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-[#1A1523]/20 border-4 border-white/80 aspect-[16/11] lg:aspect-[4/3]">
                <img
                  src="/images/hero-banner.jpg"
                  alt="ZestCart fresh food and lifestyle products"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1A1523]/25 via-transparent to-transparent" />
              </div>

              {/* Floating Highlight Card 1 */}
              <div className="hidden sm:flex items-center gap-3 p-3 pr-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-[#1A1523]/6 absolute -bottom-4 -left-4 animate-float">
                <div className="w-11 h-11 rounded-xl gradient-brand text-white flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#1A1523]">Hot From The Oven</p>
                  <p className="text-[11px] text-[#1A1523]/60 inline-flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#FFB703] fill-[#FFB703]" /> 4.9 · Saffron &amp; Fire
                  </p>
                </div>
              </div>

              {/* Floating Highlight Card 2 */}
              <div
                className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#1A1523] text-white shadow-xl absolute -top-3 -right-3"
                style={{ animationDelay: "1.2s" }}
              >
                <Banknote className="w-4 h-4 text-[#FFB703]" />
                <span className="text-xs font-bold">Zero Online Payment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: Truck,
              color: "#FF5A36",
              bg: "#FFF0EB",
              title: "Free Delivery Over ₹499",
              desc: "Combine restaurant dishes and mart items in one single order.",
            },
            {
              icon: Banknote,
              color: "#10B981",
              bg: "#ECFDF5",
              title: "Cash on Delivery / Pickup",
              desc: "Place orders instantly and pay comfortably when it arrives.",
            },
            {
              icon: ShieldCheck,
              color: "#7C3AED",
              bg: "#F3E8FF",
              title: "Live Admin Inventory",
              desc: "Real-time menus, prices & order tracking synced with MySQL.",
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-[#1A1523]/7 shadow-sm"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: feat.bg, color: feat.color }}
              >
                <feat.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#1A1523]">{feat.title}</h3>
                <p className="text-xs text-[#1A1523]/60 mt-1 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIBRANT CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
              Shop by Vibe
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
              Explore Categories
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-bold text-[#FF5A36] hover:text-[#E04422] inline-flex items-center gap-1"
          >
            See full catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-32 rounded-3xl bg-white/70 animate-pulse border border-[#1A1523]/5" />
              ))
            : categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.slug}`}
                  className="card-vibrant rounded-3xl p-3 flex items-center gap-3.5 group"
                >
                  <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden shrink-0 bg-[#FFF2E6]">
                    <img
                      src={cat.display_image || cat.image_url || "/images/dish-pizza.jpg"}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide text-white mb-1"
                      style={{ backgroundColor: cat.color || "#FF5A36" }}
                    >
                      {cat.category_type === "food" ? "Kitchen" : "Mart"}
                    </span>
                    <h3 className="font-display font-bold text-sm text-[#1A1523] truncate group-hover:text-[#FF5A36] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-[#1A1523]/50 font-medium">
                      {cat.item_count || 0} items
                    </p>
                  </div>
                </Link>
              ))}
        </div>
      </section>

      {/* FEATURED RESTAURANTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F43F5E]">
              Top Kitchens Near You
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
              Partner Restaurants
            </h2>
          </div>
          <Link
            to="/restaurants"
            className="text-sm font-bold text-[#F43F5E] hover:opacity-80 inline-flex items-center gap-1"
          >
            All restaurants <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-80 rounded-3xl bg-white animate-pulse" />
              ))
            : restaurants.map((rest) => <RestaurantCard key={rest.id} restaurant={rest} />)}
        </div>
      </section>

      {/* POPULAR RESTAURANT DISHES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
              Freshly Prepared
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
              Popular Menu Picks
            </h2>
          </div>
          <Link
            to="/products?type=food"
            className="text-sm font-bold text-[#FF5A36] hover:text-[#E04422] inline-flex items-center gap-1"
          >
            View full menus <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-96 rounded-3xl bg-white animate-pulse" />
              ))
            : dishes.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>

      {/* VIBRANT PROMO BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] gradient-brand p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl shadow-[#FF5A36]/25">
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/15 blur-2xl pointer-events-none" />
          <div className="absolute left-1/3 -bottom-24 w-72 h-72 rounded-full bg-[#FFB703]/40 blur-3xl pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-bold mb-4">
                <Clock className="w-3.5 h-3.5" /> Free Delivery Weekend
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
                Mix gadgets, groceries &amp; dinner in a single effortless cart.
              </h2>
              <p className="text-white/90 text-sm sm:text-base mt-3">
                Zero online payment required. Choose Cash on Delivery or Pay on Pickup at checkout and track your order live.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/products?type=product"
                className="px-7 py-3.5 rounded-full bg-[#1A1523] text-white font-bold text-sm hover:bg-[#2D253C] shadow-lg transition-all"
              >
                Shop Mart Deals
              </Link>
              <Link
                to="/register"
                className="px-7 py-3.5 rounded-full bg-white text-[#FF5A36] font-bold text-sm hover:bg-[#FFFBF5] shadow-lg transition-all"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CURATED STORE PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#7C3AED]">
              ZestCart Mart
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
              Trending Products
            </h2>
          </div>
          <Link
            to="/products?type=product"
            className="text-sm font-bold text-[#7C3AED] hover:opacity-80 inline-flex items-center gap-1"
          >
            Shop all products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-96 rounded-3xl bg-white animate-pulse" />
              ))
            : products.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </div>
  );
}
