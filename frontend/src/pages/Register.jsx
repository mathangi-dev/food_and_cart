import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, User, Mail, Phone, Lock, MapPin, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../services/api";

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    username: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    password: "",
    confirm_password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm_password) {
      showToast("Passwords do not match.", "error");
      return;
    }
    setSubmitting(true);
    try {
      const data = await register(form);
      showToast(`Welcome to ZestCart, ${data.user.first_name || data.user.username}!`);
      navigate("/");
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-12 rounded-[2.5rem] overflow-hidden bg-white shadow-2xl shadow-[#1A1523]/10 border border-[#1A1523]/8">
        {/* Visual Side */}
        <div className="lg:col-span-4 relative hidden lg:flex flex-col justify-between p-9 text-white overflow-hidden">
          <img
            src="/images/rest-bakery.jpg"
            alt="Fresh bakery"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/85 via-[#F43F5E]/80 to-[#FF5A36]/90" />

          <div className="relative z-10 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display font-extrabold text-2xl">ZestCart</span>
          </div>

          <div className="relative z-10 space-y-3">
            <h2 className="font-display font-extrabold text-3xl leading-tight">
              Join the freshest cart in town.
            </h2>
            <p className="text-sm text-white/85">
              Save your delivery address, order from partner kitchens &amp; mart products, and pay easily on delivery.
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:col-span-8 p-7 sm:p-10 space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#7C3AED]">
              Get Started
            </span>
            <h1 className="font-display font-extrabold text-3xl text-[#1A1523] mt-1">
              Create your account
            </h1>
            <p className="text-sm text-[#1A1523]/60 mt-1">
              Already registered?{" "}
              <Link to="/login" className="font-bold text-[#FF5A36] hover:underline">
                Sign in here
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                    placeholder="e.g. Priya Nair"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Username *</label>
                <input
                  type="text"
                  required
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="priya_nair"
                  className="w-full px-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="priya@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Delivery Address (optional)</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street, apartment, landmark"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Password * (min 6 chars)</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Create password"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Confirm Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#1A1523]/35 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={form.confirm_password}
                    onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36]"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full btn-coral font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Creating account...
                </>
              ) : (
                <>
                  Create Account <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
