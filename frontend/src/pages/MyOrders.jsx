import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  CheckCircle2,
  ChefHat,
  Truck,
  XCircle,
  Banknote,
  MapPin,
  Loader2,
} from "lucide-react";
import { orderService } from "../services/orderService";
import { formatPrice, getErrorMessage } from "../services/api";
import { useToast } from "../context/ToastContext";

const STATUS_STYLE = {
  pending: { label: "Pending", bg: "bg-amber-100 text-amber-800", icon: Clock },
  confirmed: { label: "Confirmed", bg: "bg-blue-100 text-blue-800", icon: CheckCircle2 },
  preparing: { label: "Preparing", bg: "bg-orange-100 text-orange-800", icon: ChefHat },
  out_for_delivery: { label: "On the Way", bg: "bg-violet-100 text-violet-800", icon: Truck },
  delivered: { label: "Delivered", bg: "bg-emerald-100 text-emerald-800", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", bg: "bg-rose-100 text-rose-700", icon: XCircle },
};

const STEPS = ["pending", "confirmed", "preparing", "out_for_delivery", "delivered"];

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await orderService.getOrders();
      setOrders(data);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      await orderService.cancelOrder(orderId);
      showToast("Order cancelled and stock restored.", "info");
      loadOrders();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
          Order History
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1A1523] mt-1">
          My Orders
        </h1>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#FF5A36]" />
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-[2rem] border border-[#1A1523]/8 p-14 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-[#FFF0EB] text-[#FF5A36] flex items-center justify-center mx-auto">
            <Package className="w-8 h-8" />
          </div>
          <h3 className="font-display font-bold text-xl">No orders yet</h3>
          <p className="text-sm text-[#1A1523]/60">Place your first Cash on Delivery order today!</p>
          <Link to="/products" className="inline-flex px-6 py-3 rounded-full btn-coral font-bold text-sm">
            Start Ordering
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const st = STATUS_STYLE[order.status] || STATUS_STYLE.pending;
            const Icon = st.icon;
            const currentIdx = STEPS.indexOf(order.status);

            return (
              <div
                key={order.id}
                className="bg-white rounded-[2rem] p-5 sm:p-7 border border-[#1A1523]/8 shadow-sm space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#1A1523]/8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display font-extrabold text-lg text-[#1A1523]">
                        {order.order_number}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${st.bg}`}>
                        <Icon className="w-3.5 h-3.5" />
                        {st.label}
                      </span>
                    </div>
                    <p className="text-xs text-[#1A1523]/55 mt-1">
                      Placed on {new Date(order.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-display font-extrabold text-2xl text-[#FF5A36]">
                      {formatPrice(order.total)}
                    </p>
                    <p className="text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1">
                      <Banknote className="w-3.5 h-3.5" /> {order.payment_method_display}
                    </p>
                  </div>
                </div>

                {/* Progress Timeline */}
                {order.status !== "cancelled" && (
                  <div className="grid grid-cols-5 gap-2">
                    {STEPS.map((stepKey, idx) => {
                      const done = idx <= currentIdx;
                      return (
                        <div key={stepKey} className="text-center">
                          <div
                            className={`h-2 rounded-full mb-1.5 transition-all ${
                              done ? "gradient-brand" : "bg-[#1A1523]/10"
                            }`}
                          />
                          <span
                            className={`text-[10px] sm:text-[11px] font-bold capitalize hidden sm:inline ${
                              done ? "text-[#1A1523]" : "text-[#1A1523]/35"
                            }`}
                          >
                            {stepKey.replace(/_/g, " ")}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Items */}
                <div className="space-y-2.5">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image_url || "/images/dish-pizza.jpg"}
                        alt={item.product_name}
                        className="w-12 h-12 rounded-xl object-cover bg-[#FFF2E6] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-[#1A1523] truncate">{item.product_name}</p>
                        <p className="text-xs text-[#1A1523]/55">
                          {item.restaurant_name ? `${item.restaurant_name} · ` : ""}Qty {item.quantity} × {formatPrice(item.unit_price)}
                        </p>
                      </div>
                      <span className="font-bold text-sm">{formatPrice(item.line_total)}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1A1523]/8 text-xs">
                  <span className="text-[#1A1523]/65 inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FF5A36]" />
                    {order.address}{order.city ? `, ${order.city}` : ""}
                  </span>

                  {(order.status === "pending" || order.status === "confirmed") && (
                    <button
                      onClick={() => handleCancel(order.id)}
                      className="px-4 py-1.5 rounded-full bg-rose-50 text-rose-600 font-bold hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
