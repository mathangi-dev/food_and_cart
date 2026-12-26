import api from "./api";

export const authService = {
  async register(payload) {
    const { data } = await api.post("/auth/register/", payload);
    return data;
  },
  async login(payload) {
    const { data } = await api.post("/auth/login/", payload);
    return data;
  },
  async logout() {
    const { data } = await api.post("/auth/logout/");
    return data;
  },
  async getMe() {
    const { data } = await api.get("/auth/me/");
    return data;
  },
  async updateMe(payload) {
    const { data } = await api.patch("/auth/me/", payload);
    return data;
  },
  async listUsers() {
    const { data } = await api.get("/auth/users/");
    return data;
  },
  async updateUser(id, payload) {
    const { data } = await api.patch(`/auth/users/${id}/`, payload);
    return data;
  },
  async deleteUser(id) {
    await api.delete(`/auth/users/${id}/`);
  },
};
