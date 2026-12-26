import { Link } from "react-router-dom";
import { Plus, Minus, Star, Clock, Store, UtensilsCrossed } from "lucide-react";
import { formatPrice } from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, updateQuantity, getItemInCart } = useCart();
  const cartItem = getItemInCart(product.id);
  const isFood = product.item_type === "food";
  const effectivePrice = Number(product.effective_price || product.price);
  const hasDiscount = Number(product.discount_percent || 0) > 0;
  const imgSrc = product.display_image || product.image_url || "/images/dish-pizza.jpg";

  return (
    <article className="card-vibrant rounded-3xl overflow-hidden flex flex-col h-full group">
      {/* Image */}
      <Link to={`/products/${product.id}`} className="relative block aspect-[4/3] overflow-hidden bg-[#FFF2E6]">
        <img
          src={imgSrc}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {hasDiscount && (
              <span className="px-2.5 py-1 rounded-full bg-[#FF5A36] text-white text-[11px] font-extrabold shadow-md">
                {product.discount_percent}% OFF
              </span>
            )}
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-md shadow-sm inline-flex items-center gap-1 ${
                isFood
                  ? "bg-white/90 text-[#E04422]"
                  : "bg-[#1A1523]/80 text-white"
              }`}
            >
              {isFood ? <UtensilsCrossed className="w-3 h-3" /> : <Store className="w-3 h-3" />}
              {isFood ? "Menu" : "Mart"}
            </span>
          </div>
          {isFood && (
            <span
              className={`diet-badge ${product.is_veg ? "veg" : "non-veg"} shadow-sm`}
              title={product.is_veg ? "Vegetarian" : "Non-Vegetarian"}
            >
              <span className="diet-badge-dot" />
            </span>
          )}
        </div>

        {/* Rating Pill */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm shadow-sm flex items-center gap-1 text-xs font-bold text-[#1A1523]">
          <Star className="w-3.5 h-3.5 text-[#FFB703] fill-[#FFB703]" />
          {Number(product.rating || 4.5).toFixed(1)}
        </div>

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-[#1A1523]/55 backdrop-blur-[2px] flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full bg-white text-[#1A1523] text-xs font-extrabold uppercase tracking-wide">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide mb-1.5">
          <span
            className="truncate"
            style={{ color: product.category_color || (isFood ? "#FF5A36" : "#7C3AED") }}
          >
            {product.restaurant_name || product.category_name}
          </span>
          <span className="text-[#1A1523]/45 inline-flex items-center gap-1 shrink-0 normal-case font-semibold">
            <Clock className="w-3 h-3" />
            {product.prep_time || product.restaurant_delivery_time || "Fast"}
          </span>
        </div>

        <Link to={`/products/${product.id}`} className="group/title">
          <h3 className="font-display font-bold text-[17px] leading-snug text-[#1A1523] group-hover/title:text-[#FF5A36] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-[#1A1523]/60 mt-1.5 line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price + Action */}
        <div className="mt-4 pt-3.5 border-t border-[#1A1523]/6 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display font-extrabold text-lg text-[#1A1523]">
                {formatPrice(effectivePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-[#1A1523]/40 line-through font-medium">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#1A1523]/45 font-medium">{product.unit}</span>
          </div>

          {cartItem ? (
            <div className="inline-flex items-center gap-1 rounded-full bg-[#1A1523] text-white p-1 shadow-md">
              <button
                onClick={() => updateQuantity(cartItem.id, cartItem.quantity - 1)}
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#FF5A36] flex items-center justify-center transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-bold">{cartItem.quantity}</span>
              <button
                onClick={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
                className="w-7 h-7 rounded-full bg-[#FF5A36] hover:bg-[#FF7833] flex items-center justify-center transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              disabled={product.stock === 0}
              onClick={() => addToCart(product, 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-coral text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
