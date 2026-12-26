import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Truck,
  Banknote,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../services/api";

export default function Cart() {
  const { cart, updateQuantity, removeItem, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const items = cart.items || [];
  const subtotal = Number(cart.subtotal || 0);
  const deliveryFee = Number(cart.delivery_fee || 0);
  const tax = Number(cart.tax || 0);
  const total = Number(cart.total || 0);
  const threshold = Number(cart.free_delivery_threshold || 499);
  const remainingForFree = Math.max(0, threshold - subtotal);
  const progressPct = Math.min(100, (subtotal / threshold) * 100);

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <div className="w-24 h-24 rounded-[2rem] gradient-hero border border-[#FF5A36]/20 flex items-center justify-center mx-auto shadow-lg shadow-[#FF5A36]/10">
          <ShoppingBag className="w-11 h-11 text-[#FF5A36]" />
        </div>
        <h1 className="font-display font-extrabold text-3xl text-[#1A1523]">Your cart is feeling light!</h1>
        <p className="text-sm text-[#1A1523]/65 max-w-sm mx-auto">
          Fill it with wood-fired pizza, spicy ramen, organic fruits, or fresh tech drops. Pay easily on delivery!
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/products" className="px-7 py-3.5 rounded-full btn-coral font-bold text-sm inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Shop All Items
          </Link>
          <Link
            to="/restaurants"
            className="px-7 py-3.5 rounded-full bg-white border border-[#1A1523]/12 font-bold text-sm hover:border-[#FF5A36] hover:text-[#FF5A36] transition-all"
          >
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
            Review Your Bag
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
            Shopping Cart ({cart.item_count})
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear Cart
        </button>
      </div>

      {/* Free delivery progress */}
      <div className="rounded-3xl bg-white p-5 border border-[#1A1523]/8 shadow-sm">
        <div className="flex items-center justify-between gap-2 text-sm mb-2.5">
          <span className="font-bold text-[#1A1523] inline-flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#10B981]" />
            {remainingForFree > 0 ? (
              <>
                Add <span className="text-[#FF5A36]">{formatPrice(remainingForFree)}</span> more for{" "}
                <span className="text-emerald-600">FREE delivery!</span>
              </>
            ) : (
              <span className="text-emerald-600">Yay! You unlocked FREE delivery!</span>
            )}
          </span>
          <span className="text-xs font-bold text-[#1A1523]/50">{Math.round(progressPct)}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-[#FFF2E6] overflow-hidden">
          <div
            className="h-full rounded-full gradient-fresh transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map((item) => {
            const p = item.product;
            const isFood = p.item_type === "food";
            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 rounded-3xl bg-white border border-[#1A1523]/8 shadow-sm hover:border-[#FF5A36]/25 transition-all"
              >
                <Link
                  to={`/products/${p.id}`}
                  className="w-full sm:w-28 h-28 rounded-2xl overflow-hidden shrink-0 bg-[#FFF2E6]"
                >
                  <img
                    src={p.display_image || p.image_url || "/images/dish-pizza.jpg"}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        isFood ? "bg-[#FFF0EB] text-[#E04422]" : "bg-[#F3E8FF] text-[#7C3AED]"
                      }`}
                    >
                      {isFood ? <UtensilsCrossed className="w-2.5 h-2.5" /> : <Store className="w-2.5 h-2.5" />}
                      {p.restaurant_name || p.category_name}
                    </span>
                    <span className="text-[11px] text-[#1A1523]/45 font-medium">{p.unit}</span>
                  </div>

                  <Link
                    to={`/products/${p.id}`}
                    className="font-display font-bold text-lg text-[#1A1523] hover:text-[#FF5A36] transition-colors line-clamp-1"
                  >
                    {p.name}
                  </Link>

                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-bold text-sm text-[#1A1523]">
                      {formatPrice(p.effective_price || p.price)}
                    </span>
                    <span className="text-xs text-[#1A1523]/45">each</span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#1A1523]/6">
                  <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#FFF4E8] border border-[#FF5A36]/20">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-white hover:bg-[#FF5A36] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-7 text-center font-bold text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-[#FF5A36] text-white hover:bg-[#FF7833] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[78px]">
                    <p className="font-display font-extrabold text-lg text-[#1A1523]">
                      {formatPrice(item.line_total)}
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 rounded-full text-[#1A1523]/40 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 bg-white rounded-[2rem] p-6 border border-[#1A1523]/8 shadow-xl shadow-[#1A1523]/6 sticky top-24 space-y-5">
          <h2 className="font-display font-extrabold text-xl text-[#1A1523]">Order Summary</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-[#1A1523]/75">
              <span>Items Subtotal</span>
              <span className="font-semibold text-[#1A1523]">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#1A1523]/75">
              <span>Delivery Fee</span>
              {deliveryFee === 0 ? (
                <span className="font-bold text-emerald-600">FREE</span>
              ) : (
                <span className="font-semibold text-[#1A1523]">{formatPrice(deliveryFee)}</span>
              )}
            </div>
            <div className="flex justify-between text-[#1A1523]/75">
              <span>Estimated GST (5%)</span>
              <span className="font-semibold text-[#1A1523]">{formatPrice(tax)}</span>
            </div>
            <div className="pt-3 border-t border-[#1A1523]/10 flex justify-between items-baseline">
              <span className="font-display font-bold text-base text-[#1A1523]">Grand Total</span>
              <span className="font-display font-extrabold text-2xl text-[#FF5A36]">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-900 font-medium">
            <Banknote className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>No online payment needed. Pay via <strong>Cash on Delivery</strong> or <strong>Pay on Pickup</strong>.</span>
          </div>

          <button
            onClick={() => navigate(isAuthenticated ? "/checkout" : "/login?next=/checkout")}
            className="w-full py-3.5 rounded-full btn-coral font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {isAuthenticated ? "Proceed to Checkout" : "Login to Place Order"}
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            to="/products"
            className="block text-center text-xs font-bold text-[#1A1523]/55 hover:text-[#FF5A36]"
          >
            ← Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
