import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Star, Clock, MapPin, Phone, Search, Loader2 } from "lucide-react";
import { productService } from "../services/productService";
import { formatPrice } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function RestaurantMenu() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [items, setItems] = useState([]);
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMenu = async () => {
      setLoading(true);
      try {
        const params = {};
        if (vegOnly) params.veg = "true";
        if (search.trim()) params.search = search.trim();
        const data = await productService.getRestaurantMenu(id, params);
        setRestaurant(data.restaurant);
        setItems(data.items);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadMenu();
  }, [id, vegOnly, search]);

  if (loading && !restaurant) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#FF5A36]" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h2 className="font-display font-bold text-2xl">Restaurant not found</h2>
        <Link to="/restaurants" className="inline-flex mt-5 px-6 py-3 rounded-full btn-coral font-bold text-sm">
          Back to Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link
        to="/restaurants"
        className="inline-flex items-center gap-2 text-sm font-bold text-[#1A1523]/70 hover:text-[#FF5A36] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> All Restaurants
      </Link>

      {/* Hero Banner */}
      <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#1A1523]/8">
        <div className="h-64 sm:h-80 w-full relative">
          <img
            src={restaurant.display_image || restaurant.image_url || "/images/rest-pizza.jpg"}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1523]/90 via-[#1A1523]/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  restaurant.is_open ? "bg-emerald-500" : "bg-rose-600"
                }`}
              >
                {restaurant.is_open ? "Open Now" : "Closed"}
              </span>
              <span className="px-3 py-1 rounded-full bg-white text-[#1A1523] text-xs font-extrabold inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-[#FFB703] fill-[#FFB703]" />
                {Number(restaurant.rating).toFixed(1)}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {restaurant.delivery_time}
              </span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl">{restaurant.name}</h1>
            <p className="text-white/85 text-sm sm:text-base mt-1 font-medium">{restaurant.cuisine}</p>
          </div>
        </div>

        <div className="bg-white px-6 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-[#1A1523]/70 max-w-2xl">{restaurant.description}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1A1523]/65 shrink-0">
            {restaurant.address && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF5A36]" /> {restaurant.address}
              </span>
            )}
            {restaurant.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#10B981]" /> {restaurant.phone}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#FFF2E6] text-[#E04422]">
              Min {formatPrice(restaurant.min_order)} · Delivery {formatPrice(restaurant.delivery_fee)}
            </span>
          </div>
        </div>
      </div>

      {/* Menu Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="font-display font-extrabold text-2xl text-[#1A1523]">
          Full Menu <span className="text-[#1A1523]/40 text-lg font-bold">({items.length} dishes)</span>
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#1A1523]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search this menu..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
            />
          </div>
          <button
            onClick={() => setVegOnly((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              vegOnly
                ? "bg-emerald-500 text-white border-emerald-500"
                : "bg-white text-[#1A1523]/75 border-[#1A1523]/12"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-current" /> Veg Only
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#1A1523]/8">
          <p className="font-display font-bold text-lg">No dishes match your filter.</p>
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
