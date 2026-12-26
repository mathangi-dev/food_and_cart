import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("zestcart_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("zestcart_token"));
  const [loading, setLoading] = useState(true);

  const persistAuth = useCallback((newToken, newUser) => {
    localStorage.setItem("zestcart_token", newToken);
    localStorage.setItem("zestcart_user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  }, []);

  const clearAuth = useCallback(() => {
    localStorage.removeItem("zestcart_token");
    localStorage.removeItem("zestcart_user");
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const storedToken = localStorage.getItem("zestcart_token");
    if (!storedToken) {
      setLoading(false);
      return null;
    }
    try {
      const profile = await authService.getMe();
      setUser(profile);
      localStorage.setItem("zestcart_user", JSON.stringify(profile));
      return profile;
    } catch {
      clearAuth();
      return null;
    } finally {
      setLoading(false);
    }
  }, [clearAuth]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (username, password) => {
    const data = await authService.login({ username, password });
    persistAuth(data.token, data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    persistAuth(data.token, data.user);
    return data;
  };

  const logout = async () => {
    try {
      if (token) await authService.logout();
    } catch {
      // Ignore network errors on logout
    }
    clearAuth();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        isAdmin: Boolean(user?.is_staff),
        login,
        register,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
