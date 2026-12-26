import api from "./api";
import {
  PREVIEW_CATEGORIES,
  PREVIEW_PRODUCTS,
  PREVIEW_RESTAURANTS,
} from "../data/previewCatalog";

const isBackendOffline = (err) =>
  !err?.response ||
  err.response.status === 404 ||
  err.response.status >= 502 ||
  err.code === "API_HTML_RESPONSE";

const filterProducts = (list, params = {}) => {
  let result = [...list];
  if (params.type && (params.type === "product" || params.type === "food")) {
    result = result.filter((p) => p.item_type === params.type);
  }
  if (params.category) {
    result = result.filter(
      (p) => String(p.category) === String(params.category) || p.category_slug === params.category
    );
  }
  if (params.restaurant) {
    result = result.filter(
      (p) => String(p.restaurant) === String(params.restaurant) || p.restaurant_slug === params.restaurant
    );
  }
  if (params.veg === "true") {
    result = result.filter((p) => p.is_veg);
  } else if (params.veg === "false") {
    result = result.filter((p) => !p.is_veg);
  }
  if (params.featured === "true") {
    result = result.filter((p) => p.is_featured);
  }
  if (params.search) {
    const q = params.search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category_name.toLowerCase().includes(q) ||
        (p.restaurant_name || "").toLowerCase().includes(q)
    );
  }
  if (params.sort === "price_asc") {
    result.sort((a, b) => Number(a.effective_price) - Number(b.effective_price));
  } else if (params.sort === "price_desc") {
    result.sort((a, b) => Number(b.effective_price) - Number(a.effective_price));
  } else if (params.sort === "rating") {
    result.sort((a, b) => Number(b.rating) - Number(a.rating));
  } else {
    result.sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || Number(b.rating) - Number(a.rating));
  }
  return result;
};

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
    try {
      const { data } = await api.get("/categories/", { params });
      if (!Array.isArray(data)) throw Object.assign(new Error("Invalid API response"), { code: "API_HTML_RESPONSE" });
      return data;
    } catch (err) {
      if (isBackendOffline(err)) {
        return params.type
          ? PREVIEW_CATEGORIES.filter((c) => c.category_type === params.type)
          : PREVIEW_CATEGORIES;
      }
      throw err;
    }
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
    try {
      const { data } = await api.get("/restaurants/", { params });
      if (!Array.isArray(data)) throw Object.assign(new Error("Invalid API response"), { code: "API_HTML_RESPONSE" });
      return data;
    } catch (err) {
      if (isBackendOffline(err)) {
        let rests = [...PREVIEW_RESTAURANTS];
        if (params.featured === "true") rests = rests.filter((r) => r.is_featured);
        if (params.search) {
          const q = params.search.toLowerCase().trim();
          rests = rests.filter(
            (r) =>
              r.name.toLowerCase().includes(q) ||
              r.cuisine.toLowerCase().includes(q) ||
              r.description.toLowerCase().includes(q)
          );
        }
        return rests;
      }
      throw err;
    }
  },
  async getRestaurantMenu(id, params = {}) {
    try {
      const { data } = await api.get(`/restaurants/${id}/menu/`, { params });
      if (!data?.restaurant || !Array.isArray(data?.items)) {
        throw Object.assign(new Error("Invalid API response"), { code: "API_HTML_RESPONSE" });
      }
      return data;
    } catch (err) {
      if (isBackendOffline(err)) {
        const restaurant = PREVIEW_RESTAURANTS.find((r) => String(r.id) === String(id)) || PREVIEW_RESTAURANTS[0];
        const items = filterProducts(PREVIEW_PRODUCTS, { ...params, restaurant: restaurant.id });
        return { restaurant, items };
      }
      throw err;
    }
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
    try {
      const { data } = await api.get("/products/", { params });
      if (!Array.isArray(data)) throw Object.assign(new Error("Invalid API response"), { code: "API_HTML_RESPONSE" });
      return data;
    } catch (err) {
      if (isBackendOffline(err)) {
        return filterProducts(PREVIEW_PRODUCTS, params);
      }
      throw err;
    }
  },
  async getProduct(id) {
    try {
      const { data } = await api.get(`/products/${id}/`);
      if (!data?.id) throw Object.assign(new Error("Invalid API response"), { code: "API_HTML_RESPONSE" });
      return data;
    } catch (err) {
      if (isBackendOffline(err)) {
        const match = PREVIEW_PRODUCTS.find((p) => String(p.id) === String(id));
        if (match) return match;
      }
      throw err;
    }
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
