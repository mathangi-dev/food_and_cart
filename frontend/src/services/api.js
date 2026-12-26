import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("zestcart_token");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => {
    const contentType = String(response.headers?.["content-type"] || "");
    if (
      contentType.includes("text/html") ||
      (typeof response.data === "string" && response.data.trim().startsWith("<!doctype html"))
    ) {
      const err = new Error("Backend API is not connected on this host.");
      err.code = "API_HTML_RESPONSE";
      return Promise.reject(err);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem("zestcart_token")) {
      localStorage.removeItem("zestcart_token");
      localStorage.removeItem("zestcart_user");
    }
    return Promise.reject(error);
  }
);

export const formatPrice = (value) => {
  const num = Number(value || 0);
  return `₹${num.toLocaleString("en-IN", {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
};

export const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  const data = error?.response?.data;
  if (!data) return error?.message || fallback;
  if (typeof data === "string") {
    if (data.trim().startsWith("<!doctype html") || data.trim().startsWith("<html")) {
      return "Backend API is not connected. Set VITE_API_URL to your deployed Django server.";
    }
    return data;
  }
  if (data.detail) return data.detail;
  const firstKey = Object.keys(data)[0];
  if (firstKey) {
    const val = data[firstKey];
    if (Array.isArray(val)) return `${val[0]}`;
    return String(val);
  }
  return fallback;
};

export default api;
