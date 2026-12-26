import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Search, Loader2 } from "lucide-react";
import { productService } from "../services/productService";
import { formatPrice, getErrorMessage } from "../services/api";
import { useToast } from "../context/ToastContext";

const EMPTY_FORM = {
  name: "",
  item_type: "product",
  category: "",
  restaurant: "",
  description: "",
  price: "",
  discount_price: "",
  stock: "25",
  unit: "1 unit",
  prep_time: "Express Delivery",
  rating: "4.7",
  image_url: "/images/prod-headphones.jpg",
  is_veg: true,
  is_featured: false,
  is_available: true,
};

export default function ManageProducts() {
  const { showToast } = useToast();
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const params = { include_unavailable: "true" };
      if (filterType !== "all") params.type = filterType;
      if (search.trim()) params.search = search.trim();
      const [prods, cats, rests] = await Promise.all([
        productService.getProducts(params),
        productService.getCategories({ active: "false" }),
        productService.getRestaurants(),
      ]);
      setItems(prods);
      setCategories(cats);
      setRestaurants(rests);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [filterType, search]);

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: categories[0]?.id ? String(categories[0].id) : "",
      restaurant: restaurants[0]?.id ? String(restaurants[0].id) : "",
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      item_type: p.item_type,
      category: String(p.category),
      restaurant: p.restaurant ? String(p.restaurant) : "",
      description: p.description || "",
      price: String(p.price),
      discount_price: p.discount_price ? String(p.discount_price) : "",
      stock: String(p.stock),
      unit: p.unit || "1 unit",
      prep_time: p.prep_time || "",
      rating: String(p.rating),
      image_url: p.image_url || "",
      is_veg: p.is_veg,
      is_featured: p.is_featured,
      is_available: p.is_available,
    });
    setImageFile(null);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        category: Number(form.category),
        restaurant: form.item_type === "food" && form.restaurant ? Number(form.restaurant) : null,
        discount_price: form.discount_price ? form.discount_price : null,
        stock: Number(form.stock),
      };
      if (imageFile) payload.image = imageFile;

      if (editingId) {
        await productService.updateProduct(editingId, payload);
        showToast("Item updated!");
      } else {
        await productService.createProduct(payload);
        showToast("Item created!");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete "${p.name}" permanently?`)) return;
    try {
      await productService.deleteProduct(p.id);
      showToast("Item deleted.", "info");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl">Products &amp; Restaurant Menus</h2>
          <p className="text-xs text-[#1A1523]/55 mt-0.5">{items.length} items shown</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#1A1523]/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items..."
              className="pl-9 pr-3 py-2 rounded-full bg-[#FFFBF5] border border-[#1A1523]/12 text-xs focus:outline-none focus:border-[#FF5A36]"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-[#FFFBF5] border border-[#1A1523]/12 text-xs font-bold"
          >
            <option value="all">All Types</option>
            <option value="product">Mart Products</option>
            <option value="food">Menu Dishes</option>
          </select>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full btn-coral text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-[#FF5A36]" /></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-[#1A1523]/45 border-b border-[#1A1523]/10">
                <th className="pb-3">Item</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Category / Kitchen</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Stock</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1523]/6">
              {items.map((p) => (
                <tr key={p.id} className="hover:bg-[#FFFBF5]">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.display_image || p.image_url || "/images/dish-pizza.jpg"}
                        alt={p.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 bg-[#FFF2E6]"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-[#1A1523] truncate max-w-[210px]">{p.name}</p>
                        <p className="text-[11px] text-[#1A1523]/50">
                          {p.unit}{!p.is_available ? " · Hidden" : ""}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        p.item_type === "food"
                          ? "bg-[#FFF0EB] text-[#E04422]"
                          : "bg-[#F3E8FF] text-[#7C3AED]"
                      }`}
                    >
                      {p.item_type === "food" ? "Menu" : "Mart"}
                    </span>
                  </td>
                  <td className="py-3 text-xs text-[#1A1523]/75">
                    <p className="font-semibold">{p.category_name}</p>
                    {p.restaurant_name && <p className="text-[#1A1523]/50">{p.restaurant_name}</p>}
                  </td>
                  <td className="py-3">
                    <p className="font-bold text-[#1A1523]">{formatPrice(p.effective_price)}</p>
                    {p.discount_price && (
                      <p className="text-[11px] line-through text-[#1A1523]/40">{formatPrice(p.price)}</p>
                    )}
                  </td>
                  <td className="py-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        p.stock <= 10 ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        onClick={() => openEdit(p)}
                        className="p-2 rounded-xl bg-[#FFF4E8] text-[#FF5A36] hover:bg-[#FF5A36] hover:text-white transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(p)}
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
          <div className="bg-white rounded-[2rem] max-w-2xl w-full p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5 animate-enter">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-xl">
                {editingId ? "Edit Item" : "Add Product or Menu Dish"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-[#1A1523]/6 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Item Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Item Type *</label>
                  <select
                    value={form.item_type}
                    onChange={(e) => setForm({ ...form, item_type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  >
                    <option value="product">Store Product (Mart)</option>
                    <option value="food">Restaurant Menu Item</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Category *</label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.category_type})
                      </option>
                    ))}
                  </select>
                </div>

                {form.item_type === "food" && (
                  <div>
                    <label className="block text-xs font-bold mb-1">Restaurant *</label>
                    <select
                      required
                      value={form.restaurant}
                      onChange={(e) => setForm({ ...form, restaurant: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                    >
                      <option value="">Select Restaurant</option>
                      {restaurants.map((r) => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                )}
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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Price ₹ *</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Discount ₹</label>
                  <input
                    type="number"
                    step="0.01"
                    value={form.discount_price}
                    onChange={(e) => setForm({ ...form, discount_price: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Stock *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Unit</label>
                  <input
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    placeholder="1 pack / Bowl"
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Prep Time / Dispatch</label>
                  <input
                    value={form.prep_time}
                    onChange={(e) => setForm({ ...form, prep_time: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Image URL</label>
                  <input
                    value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  />
                </div>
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

              <div className="flex flex-wrap gap-5">
                <label className="inline-flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={form.is_veg}
                    onChange={(e) => setForm({ ...form, is_veg: e.target.checked })}
                    className="accent-emerald-500"
                  />
                  Vegetarian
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
                <label className="inline-flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={form.is_available}
                    onChange={(e) => setForm({ ...form, is_available: e.target.checked })}
                    className="accent-[#7C3AED]"
                  />
                  Available for Sale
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
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Create Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
