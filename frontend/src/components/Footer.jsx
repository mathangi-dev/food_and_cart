import { Link } from "react-router-dom";
import { Sparkles, Truck, Banknote, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#1A1523] text-[#FFFBF5] relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FF5A36]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7C3AED]/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-2xl gradient-brand flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-extrabold text-2xl">
                Zest<span className="text-[#FF7833]">Cart</span>
              </span>
            </Link>
            <p className="text-sm text-white/65 leading-relaxed">
              Your vibrant marketplace for curated everyday products and piping-hot restaurant menus — delivered fast with zero online payment hassle.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFB703] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/products" className="hover:text-[#FF7833] transition-colors">All Products &amp; Dishes</Link></li>
              <li><Link to="/products?type=product" className="hover:text-[#FF7833] transition-colors">Mart Products</Link></li>
              <li><Link to="/restaurants" className="hover:text-[#FF7833] transition-colors">Partner Restaurants</Link></li>
              <li><Link to="/products?type=food" className="hover:text-[#FF7833] transition-colors">Restaurant Menus</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFB703] mb-4">
              Account
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/cart" className="hover:text-[#FF7833] transition-colors">Shopping Cart</Link></li>
              <li><Link to="/my-orders" className="hover:text-[#FF7833] transition-colors">My Orders</Link></li>
              <li><Link to="/login" className="hover:text-[#FF7833] transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-[#FF7833] transition-colors">Create Account</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#FFB703] mb-4">
              Why ZestCart
            </h4>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#10B981]">
                <Banknote className="w-4 h-4" />
              </div>
              <span>Cash on Delivery &amp; Pickup Only</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#FFB703]">
                <Truck className="w-4 h-4" />
              </div>
              <span>Free Delivery Above ₹499</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#A78BFA]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span>Built with React, Django &amp; MySQL</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} ZestCart — Dynamic E-Commerce &amp; Restaurant Platform.</p>
          <p className="inline-flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-[#FF5A36] fill-[#FF5A36]" /> for fresh drops &amp; hot plates
          </p>
        </div>
      </div>
    </footer>
  );
}
