import { useEffect, useState } from "react";
import { ShieldCheck, Trash2, Loader2, UserCheck, UserX } from "lucide-react";
import { authService } from "../services/authService";
import { getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function ManageUsers() {
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await authService.listUsers();
      setUsers(data);
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const toggleAdmin = async (u) => {
    try {
      await authService.updateUser(u.id, { is_staff: !u.is_staff });
      showToast(`Updated admin access for ${u.username}.`);
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const toggleActive = async (u) => {
    try {
      await authService.updateUser(u.id, { is_active: !u.is_active });
      showToast(`Updated account status for ${u.username}.`);
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const handleDelete = async (u) => {
    if (!window.confirm(`Delete user "${u.username}" permanently?`)) return;
    try {
      await authService.deleteUser(u.id);
      showToast("User deleted.", "info");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-[#1A1523]/8 shadow-sm space-y-5">
      <div>
        <h2 className="font-display font-extrabold text-2xl">Manage Users</h2>
        <p className="text-xs text-[#1A1523]/55 mt-0.5">{users.length} registered accounts</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-[#FF5A36]" /></div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-[#1A1523]/45 border-b border-[#1A1523]/10">
                <th className="pb-3">User</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Orders</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1523]/6">
              {users.map((u) => {
                const isSelf = u.id === currentUser?.id;
                return (
                  <tr key={u.id} className="hover:bg-[#FFFBF5]">
                    <td className="py-3">
                      <p className="font-bold text-[#1A1523]">
                        {u.full_name} {isSelf && <span className="text-[10px] text-[#FF5A36]">(You)</span>}
                      </p>
                      <p className="text-[11px] text-[#1A1523]/50">@{u.username}</p>
                    </td>
                    <td className="py-3 text-xs text-[#1A1523]/75">{u.email || "—"}</td>
                    <td className="py-3 font-bold">{u.order_count || 0}</td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          u.is_staff ? "bg-violet-100 text-violet-700" : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {u.is_staff ? "Admin" : "Customer"}
                      </span>
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          u.is_active ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {u.is_active ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          disabled={isSelf}
                          onClick={() => toggleAdmin(u)}
                          title="Toggle Admin Role"
                          className="p-2 rounded-xl bg-violet-50 text-violet-600 hover:bg-violet-600 hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                        </button>
                        <button
                          disabled={isSelf}
                          onClick={() => toggleActive(u)}
                          title={u.is_active ? "Disable User" : "Activate User"}
                          className="p-2 rounded-xl bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                        >
                          {u.is_active ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          disabled={isSelf}
                          onClick={() => handleDelete(u)}
                          title="Delete User"
                          className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-colors disabled:opacity-35 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
