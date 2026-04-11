"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UserInfo } from "@/types";

interface AuthContextType {
  user: UserInfo | null;
  isAdmin: boolean;
  hydrated: boolean;
  login: (user: UserInfo) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  hydrated: false,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("pcc_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    setHydrated(true);
  }, []);

  const login = (userData: UserInfo) => {
    localStorage.setItem("pcc_token", userData.token);
    localStorage.setItem("pcc_user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("pcc_token");
    localStorage.removeItem("pcc_user");
    setUser(null);
  };

  const isAdmin = user?.userRoles?.includes("Admin") ?? false;

  return (
    <AuthContext.Provider value={{ user, isAdmin, hydrated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
