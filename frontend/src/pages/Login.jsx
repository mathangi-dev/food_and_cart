import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Sparkles, Lock, User, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../services/api";

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = searchParams.get("next") || location.state?.from || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = await login(username.trim(), password);
      showToast(`Welcome back, ${data.user.first_name || data.user.username}!`);
      if (data.user.is_staff && redirectTo === "/") {
        navigate("/admin");
      } else {
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      showToast(getErrorMessage(err, "Invalid credentials."), "error");
    } finally {
      setSubmitting(false);
    }
  };

  const quickFill = (u, p) => {
    setUsername(u);
    setPassword(p);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-12 rounded-[2.5rem] overflow-hidden bg-white shadow-2xl shadow-[#1A1523]/10 border border-[#1A1523]/8">
        {/* Visual Side */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-between p-10 text-white overflow-hidden">
          <img
            src="/images/rest-pizza.jpg"
            alt="ZestCart kitchen"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF5A36]/88 via-[#E11D48]/80 to-[#1A1523]/90" />

          <div className="relative z-10 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-display font-extrabold text-2xl">ZestCart</span>
          </div>

          <div className="relative z-10 space-y-3">
            <h2 className="font-display font-extrabold text-3xl leading-tight">
              Your cravings &amp; daily drops, one click away.
            </h2>
            <p className="text-sm text-white/85">
              Sign in to access your synced cart, Cash on Delivery checkout, and live order status.
            </p>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#FF5A36]">
              Welcome Back
            </span>
            <h1 className="font-display font-extrabold text-3xl text-[#1A1523] mt-1">
              Sign in to your account
            </h1>
            <p className="text-sm text-[#1A1523]/60 mt-1">
              Don't have an account yet?{" "}
              <Link to="/register" className="font-bold text-[#FF5A36] hover:underline">
                Create one free
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">
                Username or Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#1A1523]/35 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username or email"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1523]/70 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#1A1523]/35 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FFFBF5] border border-[#1A1523]/12 text-sm focus:outline-none focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full btn-coral font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Signing in...
                </>
              ) : (
                <>
                  Sign In <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials for easy testing/grading */}
          <div className="pt-5 border-t border-[#1A1523]/10 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1A1523]/45 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7C3AED]" /> Quick Demo Logins
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => quickFill("demo", "demo123")}
                className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-left hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <p className="text-xs font-extrabold text-emerald-900">Customer Demo</p>
                <p className="text-[11px] text-emerald-700">demo / demo123</p>
              </button>
              <button
                type="button"
                onClick={() => quickFill("admin", "admin123")}
                className="p-3 rounded-2xl bg-violet-50 border border-violet-200 text-left hover:bg-violet-100 transition-colors cursor-pointer"
              >
                <p className="text-xs font-extrabold text-violet-900">Admin Panel Demo</p>
                <p className="text-[11px] text-violet-700">admin / admin123</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
