import api from "./api";

const toPayload = (data) => {
  const hasFile = Object.values(data).some((v) => v instanceof File);
  if (!hasFile) return data;
  const formData = new FormData();
  Object.entries(data).forEach(([key, val]) => {
    if (val === undefined || val === null) return;
    formData.append(key, val);
  });
  return formData;
};

const multipartConfig = (payload) =>
  payload instanceof FormData ? { headers: { "Content-Type": "multipart/form-data" } } : {};

export const productService = {
  // Categories
  async getCategories(params = {}) {
    const { data } = await api.get("/categories/", { params });
    return data;
  },
  async createCategory(payload) {
    const body = toPayload(payload);
    const { data } = await api.post("/categories/", body, multipartConfig(body));
    return data;
  },
  async updateCategory(id, payload) {
    const body = toPayload(payload);
    const { data } = await api.patch(`/categories/${id}/`, body, multipartConfig(body));
    return data;
  },
  async deleteCategory(id) {
    await api.delete(`/categories/${id}/`);
  },

  // Restaurants
  async getRestaurants(params = {}) {
    const { data } = await api.get("/restaurants/", { params });
    return data;
  },
  async getRestaurantMenu(id, params = {}) {
    const { data } = await api.get(`/restaurants/${id}/menu/`, { params });
    return data;
  },
  async createRestaurant(payload) {
    const body = toPayload(payload);
    const { data } = await api.post("/restaurants/", body, multipartConfig(body));
    return data;
  },
  async updateRestaurant(id, payload) {
    const body = toPayload(payload);
    const { data } = await api.patch(`/restaurants/${id}/`, body, multipartConfig(body));
    return data;
  },
  async deleteRestaurant(id) {
    await api.delete(`/restaurants/${id}/`);
  },

  // Products & Menu Items
  async getProducts(params = {}) {
    const { data } = await api.get("/products/", { params });
    return data;
  },
  async getProduct(id) {
    const { data } = await api.get(`/products/${id}/`);
    return data;
  },
  async createProduct(payload) {
    const body = toPayload(payload);
    const { data } = await api.post("/products/", body, multipartConfig(body));
    return data;
  },
  async updateProduct(id, payload) {
    const body = toPayload(payload);
    const { data } = await api.patch(`/products/${id}/`, body, multipartConfig(body));
    return data;
  },
  async deleteProduct(id) {
    await api.delete(`/products/${id}/`);
  },
};
