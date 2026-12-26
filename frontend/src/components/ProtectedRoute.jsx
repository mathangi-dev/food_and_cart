import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Loader2, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-[#1A1523]/60">
        <Loader2 className="w-8 h-8 animate-spin text-[#FF5A36]" />
        <p className="text-sm font-medium">Loading your session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-3xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-5">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="font-display font-extrabold text-2xl mb-2">Admin Access Required</h2>
        <p className="text-sm text-[#1A1523]/65 mb-6">
          This area is restricted to ZestCart administrators. Please sign in with an admin account to manage products, restaurants, and orders.
        </p>
        <Link to="/" className="inline-flex px-6 py-3 rounded-full btn-coral font-bold text-sm">
          Back to Home
        </Link>
      </div>
    );
  }

  return children;
}
