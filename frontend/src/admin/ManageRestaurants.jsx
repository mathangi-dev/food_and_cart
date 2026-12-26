import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2, Star } from "lucide-react";
import { productService } from "../services/productService";
import { formatPrice, getErrorMessage } from "../services/api";
import { useToast } from "../context/ToastContext";

const EMPTY_FORM = {
  name: "",
  cuisine: "",
  description: "",
  address: "",
  phone: "",
  rating: "4.6",
  delivery_time: "25-35 min",
  min_order: "199",
  delivery_fee: "29",
  image_url: "/images/rest-pizza.jpg",
  is_open: true,
  is_featured: true,
};

export default function ManageRestaurants() {
  const { showToast } = useToast();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await productService.getRestaurants();
      setRestaurants(data);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setModalOpen(true);
  };

  const openEdit = (r) => {
    setEditingId(r.id);
    setForm({
      name: r.name,
      cuisine: r.cuisine,
      description: r.description || "",
      address: r.address || "",
      phone: r.phone || "",
      rating: String(r.rating),
      delivery_time: r.delivery_time,
      min_order: String(r.min_order),
      delivery_fee: String(r.delivery_fee),
      image_url: r.image_url || "",
      is_open: r.is_open,
      is_featured: r.is_featured,
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      if (imageFile) payload.image = imageFile;
      if (editingId) {
        await productService.updateRestaurant(editingId, payload);
        showToast("Restaurant updated!");
      } else {
        await productService.createRestaurant(payload);
        showToast("Restaurant added!");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (r) => {
    if (!window.confirm(`Delete "${r.name}" and its menu items?`)) return;
    try {
      await productService.deleteRestaurant(r.id);
      showToast("Restaurant deleted.", "info");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl">Manage Restaurants</h2>
          <p className="text-xs text-[#1A1523]/55 mt-0.5">{restaurants.length} partner kitchens</p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-coral text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Restaurant
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-[#FF5A36]" /></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-[#1A1523]/45 border-b border-[#1A1523]/10">
                <th className="pb-3">Restaurant</th>
                <th className="pb-3">Cuisine</th>
                <th className="pb-3">ETA / Fee</th>
                <th className="pb-3">Rating</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1523]/6">
              {restaurants.map((r) => (
                <tr key={r.id} className="hover:bg-[#FFFBF5]">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={r.display_image || r.image_url || "/images/rest-pizza.jpg"}
                        alt={r.name}
                        className="w-14 h-10 rounded-xl object-cover shrink-0 bg-[#FFF2E6]"
                      />
                      <div>
                        <p className="font-bold text-[#1A1523]">{r.name}</p>
                        <p className="text-[11px] text-[#1A1523]/50">{r.menu_count || 0} dishes</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-[#1A1523]/75">{r.cuisine}</td>
                  <td className="py-3 text-xs font-medium">
                    {r.delivery_time} · {formatPrice(r.delivery_fee)}
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 text-[#FFB703] fill-[#FFB703]" /> {r.rating}
                    </span>
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        r.is_open ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {r.is_open ? "Open" : "Closed"}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        onClick={() => openEdit(r)}
                        className="p-2 rounded-xl bg-[#FFF4E8] text-[#FF5A36] hover:bg-[#FF5A36] hover:text-white transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(r)}
                        className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[90] bg-[#1A1523]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-xl w-full p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5 animate-enter">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-xl">
                {editingId ? "Edit Restaurant" : "Add New Restaurant"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-[#1A1523]/6 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Cuisine *</label>
                  <input
                    required
                    value={form.cuisine}
                    onChange={(e) => setForm({ ...form, cuisine: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Address</label>
                  <input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Phone</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">ETA</label>
                  <input
                    value={form.delivery_time}
                    onChange={(e) => setForm({ ...form, delivery_time: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Min ₹</label>
                  <input
                    type="number"
                    value={form.min_order}
                    onChange={(e) => setForm({ ...form, min_order: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Fee ₹</label>
                  <input
                    type="number"
                    value={form.delivery_fee}
                    onChange={(e) => setForm({ ...form, delivery_fee: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Image URL</label>
                <input
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Upload Image File (optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="w-full text-xs"
                />
              </div>

              <div className="flex gap-6">
                <label className="inline-flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={form.is_open}
                    onChange={(e) => setForm({ ...form, is_open: e.target.checked })}
                    className="accent-emerald-500"
                  />
                  Open Now
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                    className="accent-[#FF5A36]"
                  />
                  Featured on Home
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#1A1523]/15 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full btn-coral text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Add Restaurant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
