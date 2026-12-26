import { useEffect, useState } from "react";
import { Trash2, Loader2, MapPin, Phone } from "lucide-react";
import { orderService } from "../services/orderService";
import { formatPrice, getErrorMessage } from "../services/api";
import { useToast } from "../context/ToastContext";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "preparing", label: "Preparing" },
  { value: "out_for_delivery", label: "Out for Delivery" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export default function ManageOrders() {
  const { showToast } = useToast();
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const params = { scope: "admin" };
      if (statusFilter) params.status = statusFilter;
      const data = await orderService.getOrders(params);
      setOrders(data);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      showToast("Order status updated!");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const handleDelete = async (order) => {
    if (!window.confirm(`Delete order ${order.order_number}?`)) return;
    try {
      await orderService.deleteOrder(order.id);
      showToast("Order deleted.", "info");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl">Manage Orders</h2>
          <p className="text-xs text-[#1A1523]/55 mt-0.5">{orders.length} orders listed</p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-full bg-[#FFFBF5] border border-[#1A1523]/12 text-xs font-bold"
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-[#FF5A36]" /></div>
      ) : orders.length === 0 ? (
        <p className="text-sm text-[#1A1523]/55 py-10 text-center">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-[#1A1523]/10 p-4 sm:p-5 space-y-3 hover:border-[#FF5A36]/30 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-display font-extrabold text-base text-[#1A1523]">
                    {order.order_number}
                  </span>
                  <span className="ml-2.5 text-xs font-semibold text-[#1A1523]/60">
                    {order.full_name} (@{order.username})
                  </span>
                  <p className="text-[11px] text-[#1A1523]/45 mt-0.5">
                    {new Date(order.created_at).toLocaleString("en-IN")} · {order.payment_method_display}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-display font-extrabold text-lg text-[#FF5A36]">
                    {formatPrice(order.total)}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="px-3 py-1.5 rounded-full bg-[#FFF4E8] border border-[#FF5A36]/25 text-xs font-bold text-[#1A1523] cursor-pointer"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => handleDelete(order)}
                    className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {order.items.map((item) => (
                  <span
                    key={item.id}
                    className="px-2.5 py-1 rounded-full bg-[#FFFBF5] border border-[#1A1523]/8 font-medium"
                  >
                    {item.product_name} × {item.quantity}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 text-[11px] text-[#1A1523]/60 pt-2 border-t border-[#1A1523]/6">
                <span className="inline-flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {order.phone}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {order.address}{order.city ? `, ${order.city}` : ""}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
