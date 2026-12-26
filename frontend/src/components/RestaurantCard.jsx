import { Link } from "react-router-dom";
import { Star, Clock, ArrowRight, Utensils } from "lucide-react";
import { formatPrice } from "../services/api";

export default function RestaurantCard({ restaurant }) {
  const imgSrc = restaurant.display_image || restaurant.image_url || "/images/rest-pizza.jpg";

  return (
    <Link
      to={`/restaurants/${restaurant.id}`}
      className="card-vibrant rounded-3xl overflow-hidden flex flex-col h-full group"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#FFF2E6]">
        <img
          src={imgSrc}
          alt={restaurant.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1523]/75 via-[#1A1523]/15 to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${
              restaurant.is_open ? "bg-emerald-500 text-white" : "bg-rose-600 text-white"
            }`}
          >
            {restaurant.is_open ? "Open Now" : "Closed"}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/95 text-[#1A1523] text-[11px] font-bold inline-flex items-center gap-1">
            <Star className="w-3 h-3 text-[#FFB703] fill-[#FFB703]" />
            {Number(restaurant.rating).toFixed(1)}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h3 className="font-display font-extrabold text-xl leading-tight">{restaurant.name}</h3>
          <p className="text-xs text-white/85 font-medium mt-0.5">{restaurant.cuisine}</p>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <p className="text-xs text-[#1A1523]/65 line-clamp-2 leading-relaxed flex-1">
          {restaurant.description}
        </p>

        <div className="mt-4 pt-3.5 border-t border-[#1A1523]/6 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3 text-[#1A1523]/70 font-semibold">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#FF5A36]" />
              {restaurant.delivery_time}
            </span>
            <span className="inline-flex items-center gap-1">
              <Utensils className="w-3.5 h-3.5 text-[#7C3AED]" />
              {restaurant.menu_count || 0} dishes
            </span>
          </div>
          <span className="text-[#FF5A36] font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            Menu <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
        <p className="text-[11px] text-[#1A1523]/45 mt-1.5 font-medium">
          Min order {formatPrice(restaurant.min_order)} · Delivery {formatPrice(restaurant.delivery_fee)}
        </p>
      </div>
    </Link>
  );
}
