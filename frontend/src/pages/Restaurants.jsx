import { useEffect, useState } from "react";
import { Search, UtensilsCrossed } from "lucide-react";
import { productService } from "../services/productService";
import RestaurantCard from "../components/RestaurantCard";

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await productService.getRestaurants(search.trim() ? { search: search.trim() } : {});
        setRestaurants(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-[2rem] bg-gradient-to-br from-[#FF5A36] via-[#FF7A36] to-[#FFB703] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl shadow-[#FF5A36]/20">
        <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-white/15 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3">
              <UtensilsCrossed className="w-3.5 h-3.5" /> Partner Kitchens
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl">
              Restaurants &amp; Live Menus
            </h1>
            <p className="text-white/90 text-sm sm:text-base mt-2 max-w-xl">
              Pick a kitchen, browse fresh dishes straight from our MySQL database, and order with Cash on Delivery.
            </p>
          </div>
          <div className="w-full md:w-80 relative">
            <Search className="w-4 h-4 text-[#1A1523]/45 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search cuisine or kitchen..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white text-[#1A1523] text-sm shadow-lg focus:outline-none placeholder:text-[#1A1523]/40"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-80 rounded-3xl bg-white animate-pulse" />
          ))}
        </div>
      ) : restaurants.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[2rem] border border-[#1A1523]/8">
          <h3 className="font-display font-bold text-xl">No restaurants matched "{search}"</h3>
          <button
            onClick={() => setSearch("")}
            className="mt-4 px-5 py-2.5 rounded-full btn-coral text-sm font-bold cursor-pointer"
          >
            Show All Kitchens
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((rest) => (
            <RestaurantCard key={rest.id} restaurant={rest} />
          ))}
        </div>
      )}
    </div>
  );
}
