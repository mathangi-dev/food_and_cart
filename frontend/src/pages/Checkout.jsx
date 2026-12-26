import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Banknote,
  Store,
  MapPin,
  Phone,
  User,
  CheckCircle2,
  ArrowRight,
  Loader2,
  Package,
  FileText,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { orderService } from "../services/orderService";
import { formatPrice, getErrorMessage } from "../services/api";

export default function Checkout() {
  const { user } = useAuth();
  const { cart, fetchCart } = useCart();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    notes: "",
    payment_method: "COD",
  });
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        full_name: prev.full_name || user.full_name || user.username || "",
        phone: prev.phone || user.phone || "",
        address: prev.address || user.address || "",
        city: prev.city || user.city || "",
        pincode: prev.pincode || user.pincode || "",
      }));
    }
  }, [user]);

  const subtotal = Number(cart.subtotal || 0);
  const tax = Number(cart.tax || 0);
  const deliveryFee =
    form.payment_method === "PICKUP" ? 0 : Number(cart.delivery_fee || 0);
  const grandTotal = subtotal + deliveryFee + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.phone.trim() || !form.address.trim()) {
      showToast("Please fill in your name, phone, and address.", "error");
      return;
    }
    setSubmitting(true);
    try {
      const order = await orderService.placeOrder(form);
      setPlacedOrder(order);
      await fetchCart();
      showToast(`Order ${order.order_number} placed successfully!`);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-emerald-200 shadow-2xl shadow-emerald-500/10 text-center space-y-6 animate-enter">
          <div className="w-20 h-20 rounded-3xl gradient-fresh text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
              Order Confirmed
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-3">
              Woohoo! Order Placed
            </h1>
            <p className="text-sm text-[#1A1523]/65 mt-2">
              Your order <strong className="text-[#1A1523]">{placedOrder.order_number}</strong> is confirmed and being prepared.
            </p>
          </div>

          <div className="rounded-3xl bg-[#FFFBF5] border border-[#1A1523]/8 p-5 text-left space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#1A1523]/60">Payment Method</span>
              <span className="font-bold text-emerald-700">{placedOrder.payment_method_display}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1A1523]/60">Deliver To</span>
              <span className="font-semibold text-[#1A1523] text-right max-w-[60%]">
                {placedOrder.address}
                {placedOrder.city ? `, ${placedOrder.city}` : ""}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#1A1523]/10">
              <span className="font-bold text-[#1A1523]">Amount Payable</span>
              <span className="font-display font-extrabold text-xl text-[#FF5A36]">
                {formatPrice(placedOrder.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/my-orders"
              className="px-7 py-3.5 rounded-full btn-coral font-bold text-sm inline-flex items-center gap-2"
            >
              <Package className="w-4 h-4" /> Track My Order
            </Link>
            <Link
              to="/products"
              className="px-7 py-3.5 rounded-full bg-[#1A1523] text-white font-bold text-sm hover:bg-[#2D253C]"
            >
              Keep Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-display font-bold text-2xl">Your cart is empty</h2>
        <p className="text-sm text-[#1A1523]/65">Add a few tasty dishes or products first.</p>
        <Link to="/products" className="inline-flex px-6 py-3 rounded-full btn-coral font-bold text-sm">
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
          Fast &amp; Offline Checkout
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Payment Mode */}
          <div className="bg-white rounded-[2rem] p-6 border border-[#1A1523]/8 shadow-sm space-y-4">
            <h2 className="font-display font-bold text-lg text-[#1A1523]">
              1. Choose Payment Option <span className="text-xs text-emerald-600 font-semibold">(No Online Payment)</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  id: "COD",
                  icon: Banknote,
                  title: "Cash on Delivery",
                  desc: "Pay cash or hand over exact amount at your doorstep.",
                },
                {
                  id: "PICKUP",
                  icon: Store,
                  title: "Pay on Pickup",
                  desc: "Skip delivery fee & pay when collecting your order.",
                },
              ].map((opt) => {
                const active = form.payment_method === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, payment_method: opt.id }))}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#FF5A36] bg-[#FFF4EE] shadow-sm"
                        : "border-[#1A1523]/10 bg-white hover:border-[#FF5A36]/40"
                    }`}
                  >
                    <opt.icon className={`w-6 h-6 mb-2 ${active ? "text-[#FF5A36]" : "text-[#1A1523]/50"}`} />
                    <p className="font-display font-bold text-sm text-[#1A1523]">{opt.title}</p>
                    <p className="text-xs text-[#1A1523]/60 mt-1">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Delivery Details */}
          <div className="bg-white rounded-[2rem] p-6 border border-[#1A1523]/8 shadow-sm space-y-4">
            <h2 className="font-display font-bold text-lg text-[#1A1523]">2. Delivery Details</h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                    placeholder="e.g. 9876543210"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Street Address / Flat *</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-3.5" />
                <textarea
                  rows={2}
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                  placeholder="House/Flat no., street, landmark"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">City</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  placeholder="Bengaluru"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Pincode</label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  placeholder="560038"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Order Notes (optional)</label>
              <div className="relative">
                <FileText className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-3.5" />
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  placeholder="Extra spice, leave at door, call on arrival..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 bg-white rounded-[2rem] p-6 border border-[#1A1523]/8 shadow-xl shadow-[#1A1523]/6 space-y-5 sticky top-24">
          <h2 className="font-display font-extrabold text-xl">Order Summary</h2>

          <div className="max-h-64 overflow-y-auto space-y-3 pr-1">
            {cart.items.map((ci) => (
              <div key={ci.id} className="flex items-center gap-3">
                <img
                  src={ci.product.display_image || ci.product.image_url || "/images/dish-pizza.jpg"}
                  alt={ci.product.name}
                  className="w-12 h-12 rounded-xl object-cover bg-[#FFF2E6] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#1A1523] truncate">{ci.product.name}</p>
                  <p className="text-xs text-[#1A1523]/55">
                    Qty {ci.quantity} × {formatPrice(ci.product.effective_price || ci.product.price)}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#1A1523]">{formatPrice(ci.line_total)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-4 border-t border-[#1A1523]/10 text-sm">
            <div className="flex justify-between text-[#1A1523]/70">
              <span>Subtotal</span>
              <span className="font-semibold text-[#1A1523]">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#1A1523]/70">
              <span>Delivery Fee</span>
              <span className="font-bold text-emerald-600">
                {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between text-[#1A1523]/70">
              <span>GST (5%)</span>
              <span className="font-semibold text-[#1A1523]">{formatPrice(tax)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-[#1A1523]/10">
              <span className="font-display font-bold text-base">Payable on {form.payment_method === "PICKUP" ? "Pickup" : "Delivery"}</span>
              <span className="font-display font-extrabold text-2xl text-[#FF5A36]">
                {formatPrice(grandTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-full btn-coral font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Placing Order...
              </>
            ) : (
              <>
                Place Order ({form.payment_method === "PICKUP" ? "Pay on Pickup" : "Cash on Delivery"})
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </aside>
      </form>
    </div>
  );
}
