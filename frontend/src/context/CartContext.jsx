import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { orderService } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { useAuth } from "./AuthContext";
import { useToast } from "./ToastContext";

const CartContext = createContext(null);
const GUEST_CART_KEY = "zestcart_guest_cart";
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 39;
const TAX_RATE = 0.05;

const computeGuestCart = (items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.product.effective_price || item.product.price) * item.quantity,
    0
  );
  const delivery_fee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = Number((subtotal * TAX_RATE).toFixed(2));
  const total = subtotal === 0 ? 0 : Number((subtotal + delivery_fee + tax).toFixed(2));
  const item_count = items.reduce((sum, item) => sum + item.quantity, 0);
  return {
    items: items.map((i) => ({
      ...i,
      line_total: Number(i.product.effective_price || i.product.price) * i.quantity,
    })),
    item_count,
    subtotal,
    delivery_fee,
    tax,
    total,
    free_delivery_threshold: FREE_DELIVERY_THRESHOLD,
  };
};

const readGuestItems = () => {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { showToast } = useToast();
  const [cart, setCart] = useState(() => computeGuestCart([]));
  const [loading, setLoading] = useState(false);

  const saveGuestItems = (items) => {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
    setCart(computeGuestCart(items));
  };

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(computeGuestCart(readGuestItems()));
      return;
    }
    setLoading(true);
    try {
      const guestItems = readGuestItems();
      if (guestItems.length > 0) {
        const synced = await orderService.syncCart(
          guestItems.map((gi) => ({ product_id: gi.product.id, quantity: gi.quantity }))
        );
        localStorage.removeItem(GUEST_CART_KEY);
        setCart(synced);
      } else {
        const serverCart = await orderService.getCart();
        setCart(serverCart);
      }
    } catch {
      // Keep current cart state on transient failure
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!authLoading) {
      fetchCart();
    }
  }, [authLoading, isAuthenticated, fetchCart]);

  const addToCart = async (product, quantity = 1) => {
    if (!product || product.stock < 1) {
      showToast("Sorry, this item is currently out of stock.", "error");
      return;
    }
    if (isAuthenticated) {
      try {
        const updated = await orderService.addCartItem(product.id, quantity);
        setCart(updated);
        showToast(`Added ${product.name} to cart!`);
      } catch (err) {
        showToast(getErrorMessage(err), "error");
      }
      return;
    }

    const items = readGuestItems();
    const idx = items.findIndex((i) => i.product.id === product.id);
    if (idx >= 0) {
      items[idx].quantity = Math.min(items[idx].quantity + quantity, product.stock);
    } else {
      items.push({ id: `guest-${product.id}`, product, quantity: Math.min(quantity, product.stock) });
    }
    saveGuestItems(items);
    showToast(`Added ${product.name} to cart!`);
  };

  const updateQuantity = async (cartItemId, newQuantity) => {
    if (isAuthenticated) {
      try {
        const updated = await orderService.updateCartItem(cartItemId, newQuantity);
        setCart(updated);
      } catch (err) {
        showToast(getErrorMessage(err), "error");
      }
      return;
    }

    let items = readGuestItems();
    if (newQuantity <= 0) {
      items = items.filter((i) => i.id !== cartItemId);
    } else {
      items = items.map((i) =>
        i.id === cartItemId ? { ...i, quantity: Math.min(newQuantity, i.product.stock || 99) } : i
      );
    }
    saveGuestItems(items);
  };

  const removeItem = async (cartItemId) => {
    if (isAuthenticated) {
      try {
        const updated = await orderService.removeCartItem(cartItemId);
        setCart(updated);
        showToast("Item removed from cart.", "info");
      } catch (err) {
        showToast(getErrorMessage(err), "error");
      }
      return;
    }
    const items = readGuestItems().filter((i) => i.id !== cartItemId);
    saveGuestItems(items);
    showToast("Item removed from cart.", "info");
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        const updated = await orderService.clearCart();
        setCart(updated);
      } catch (err) {
        showToast(getErrorMessage(err), "error");
      }
      return;
    }
    localStorage.removeItem(GUEST_CART_KEY);
    setCart(computeGuestCart([]));
  };

  const getItemInCart = (productId) =>
    cart.items.find((i) => i.product?.id === productId) || null;

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount: cart.item_count || 0,
        loading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        getItemInCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
