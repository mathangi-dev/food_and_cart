import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Clock,
  Plus,
  Minus,
  ShoppingBag,
  Banknote,
  Truck,
  CheckCircle2,
  Loader2,
  UtensilsCrossed,
  Store,
} from "lucide-react";
import { productService } from "../services/productService";
import { formatPrice } from "../services/api";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await productService.getProduct(id);
        setProduct(data);
        setQty(1);
        const rel = await productService.getProducts({ category: data.category_slug });
        setRelated(rel.filter((p) => p.id !== data.id).slice(0, 4));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#FF5A36]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <h2 className="font-display font-bold text-2xl">Item not found</h2>
        <Link to="/products" className="inline-flex mt-5 px-6 py-3 rounded-full btn-coral font-bold text-sm">
          Browse Catalog
        </Link>
      </div>
    );
  }

  const isFood = product.item_type === "food";
  const effectivePrice = Number(product.effective_price || product.price);
  const hasDiscount = Number(product.discount_percent || 0) > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <Link
        to={isFood && product.restaurant ? `/restaurants/${product.restaurant}` : "/products"}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#1A1523]/70 hover:text-[#FF5A36]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to {isFood && product.restaurant_name ? product.restaurant_name : "Catalog"}
      </Link>

      <div className="grid lg:grid-cols-12 gap-10 bg-white rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-[#1A1523]/8 shadow-xl shadow-[#1A1523]/6">
        {/* Image */}
        <div className="lg:col-span-6 relative rounded-[2rem] overflow-hidden bg-[#FFF2E6] aspect-[4/3]">
          <img
            src={product.display_image || product.image_url || "/images/dish-pizza.jpg"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {hasDiscount && (
            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#FF5A36] text-white text-xs font-extrabold shadow-lg">
              SAVE {product.discount_percent}%
            </span>
          )}
        </div>

        {/* Info */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold text-white inline-flex items-center gap-1.5"
                style={{ backgroundColor: product.category_color || "#FF5A36" }}
              >
                {isFood ? <UtensilsCrossed className="w-3.5 h-3.5" /> : <Store className="w-3.5 h-3.5" />}
                {product.category_name}
              </span>

              {isFood && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFBF5] border border-[#1A1523]/10 text-xs font-bold">
                  <span className={`diet-badge ${product.is_veg ? "veg" : "non-veg"}`}>
                    <span className="diet-badge-dot" />
                  </span>
                  {product.is_veg ? "Veg" : "Non-Veg"}
                </span>
              )}

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-[#FFB703] text-[#FFB703]" />
                {Number(product.rating).toFixed(1)}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] leading-tight">
              {product.name}
            </h1>

            {product.restaurant_name && (
              <Link
                to={`/restaurants/${product.restaurant}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF5A36] hover:underline"
              >
                Served fresh by {product.restaurant_name} →
              </Link>
            )}

            <p className="text-sm sm:text-base text-[#1A1523]/70 leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="pt-2 flex items-baseline gap-3">
              <span className="font-display font-extrabold text-4xl text-[#1A1523]">
                {formatPrice(effectivePrice)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-[#1A1523]/40 line-through font-semibold">
                  {formatPrice(product.price)}
                </span>
              )}
              <span className="text-sm text-[#1A1523]/55 font-medium">/ {product.unit}</span>
            </div>

            {/* Meta badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/8">
                <Clock className="w-4 h-4 text-[#FF5A36] mb-1" />
                <p className="text-xs font-bold text-[#1A1523]">{product.prep_time || "Fast"}</p>
                <p className="text-[11px] text-[#1A1523]/50">ETA / Dispatch</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/8">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mb-1" />
                <p className="text-xs font-bold text-[#1A1523]">
                  {product.stock > 0 ? `${product.stock} in stock` : "Sold Out"}
                </p>
                <p className="text-[11px] text-[#1A1523]/50">Availability</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/8 col-span-2 sm:col-span-1">
                <Banknote className="w-4 h-4 text-[#7C3AED] mb-1" />
                <p className="text-xs font-bold text-[#1A1523]">COD Ready</p>
                <p className="text-[11px] text-[#1A1523]/50">No online pay</p>
              </div>
            </div>
          </div>

          {/* Add to Cart Bar */}
          <div className="pt-5 border-t border-[#1A1523]/8 space-y-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#FFF4E8] border border-[#FF5A36]/20">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full bg-white text-[#1A1523] hover:bg-[#FF5A36] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-display font-extrabold text-lg">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                  className="w-9 h-9 rounded-full bg-white text-[#1A1523] hover:bg-[#FF5A36] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                disabled={product.stock === 0}
                onClick={() => addToCart(product, qty)}
                className="flex-1 min-w-[200px] py-3.5 px-7 rounded-full btn-coral font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-45 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add {qty} to Cart · {formatPrice(effectivePrice * qty)}
              </button>
            </div>
            <p className="text-xs text-[#1A1523]/55 inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-emerald-500" />
              Free delivery on orders of ₹499 or more. Pay cash on delivery or pickup.
            </p>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-6">You Might Also Love</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
