import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import { productService } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { useToast } from "../context/ToastContext";

const EMPTY_FORM = {
  name: "",
  category_type: "product",
  description: "",
  color: "#FF5A36",
  image_url: "/images/prod-produce.jpg",
  is_active: true,
};

export default function ManageCategories() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await productService.getCategories({ active: "false" });
      setCategories(data);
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

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      category_type: cat.category_type,
      description: cat.description || "",
      color: cat.color || "#FF5A36",
      image_url: cat.image_url || "",
      is_active: cat.is_active,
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
        await productService.updateCategory(editingId, payload);
        showToast("Category updated!");
      } else {
        await productService.createCategory(payload);
        showToast("Category created!");
      }
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.name}"? This may also delete its items.`)) return;
    try {
      await productService.deleteCategory(cat.id);
      showToast("Category deleted.", "info");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl">Manage Categories</h2>
          <p className="text-xs text-[#1A1523]/55 mt-0.5">{categories.length} total categories</p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-coral text-xs font-bold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-[#FF5A36]" /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-[#1A1523]/10 p-4 flex items-center gap-3.5 hover:border-[#FF5A36]/40 transition-colors"
            >
              <img
                src={cat.display_image || cat.image_url || "/images/prod-produce.jpg"}
                alt={cat.name}
                className="w-16 h-16 rounded-xl object-cover bg-[#FFF2E6] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white uppercase"
                    style={{ backgroundColor: cat.color || "#FF5A36" }}
                  >
                    {cat.category_type}
                  </span>
                  {!cat.is_active && (
                    <span className="px-2 py-0.5 rounded-full bg-gray-200 text-gray-600 text-[10px] font-bold">
                      Hidden
                    </span>
                  )}
                </div>
                <h3 className="font-display font-bold text-sm truncate">{cat.name}</h3>
                <p className="text-[11px] text-[#1A1523]/50">{cat.item_count || 0} items</p>
              </div>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => openEdit(cat)}
                  className="p-2 rounded-xl bg-[#FFF4E8] text-[#FF5A36] hover:bg-[#FF5A36] hover:text-white transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(cat)}
                  className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[90] bg-[#1A1523]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 animate-enter">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-extrabold text-xl">
                {editingId ? "Edit Category" : "Add New Category"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-[#1A1523]/6 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">Category Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Type</label>
                  <select
                    value={form.category_type}
                    onChange={(e) => setForm({ ...form, category_type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm"
                  >
                    <option value="product">Store Product</option>
                    <option value="food">Restaurant Food</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Badge Color</label>
                  <input
                    type="color"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="w-full h-[42px] rounded-2xl border border-[#1A1523]/12 cursor-pointer"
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

              <div>
                <label className="block text-xs font-bold mb-1">Image URL (or upload below)</label>
                <input
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  placeholder="/images/dish-pizza.jpg or https://..."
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

              <label className="inline-flex items-center gap-2 text-xs font-bold">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="accent-[#FF5A36]"
                />
                Visible on storefront
              </label>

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
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
