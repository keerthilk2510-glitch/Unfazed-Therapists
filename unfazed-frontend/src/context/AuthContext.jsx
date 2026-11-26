import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("unfazed_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const value = useMemo(() => {
    const login = (userData, token) => {
      localStorage.setItem("unfazed_user", JSON.stringify(userData));
      localStorage.setItem("unfazed_access_token", token);
      setUser(userData);
    };

    const logout = () => {
      localStorage.removeItem("unfazed_user");
      localStorage.removeItem("unfazed_access_token");
      setUser(null);
    };

    return { user, login, logout, isAuthenticated: Boolean(user) };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}