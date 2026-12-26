import api from "./api";

export const orderService = {
  // Cart API
  async getCart() {
    const { data } = await api.get("/cart/");
    return data;
  },
  async addCartItem(product_id, quantity = 1) {
    const { data } = await api.post("/cart/items/", { product_id, quantity });
    return data;
  },
  async updateCartItem(item_id, quantity) {
    const { data } = await api.patch(`/cart/items/${item_id}/`, { quantity });
    return data;
  },
  async removeCartItem(item_id) {
    const { data } = await api.delete(`/cart/items/${item_id}/`);
    return data;
  },
  async clearCart() {
    const { data } = await api.post("/cart/clear/");
    return data;
  },
  async syncCart(items) {
    const { data } = await api.post("/cart/sync/", { items });
    return data;
  },

  // Orders API
  async placeOrder(payload) {
    const { data } = await api.post("/orders/", payload);
    return data;
  },
  async getOrders(params = {}) {
    const { data } = await api.get("/orders/", { params });
    return data;
  },
  async getOrder(id) {
    const { data } = await api.get(`/orders/${id}/`);
    return data;
  },
  async cancelOrder(id) {
    const { data } = await api.post(`/orders/${id}/cancel/`);
    return data;
  },
  async updateOrderStatus(id, status) {
    const { data } = await api.patch(`/orders/${id}/`, { status });
    return data;
  },
  async deleteOrder(id) {
    await api.delete(`/orders/${id}/`);
  },
  async getAdminStats() {
    const { data } = await api.get("/orders/admin/stats/");
    return data;
  },
};
