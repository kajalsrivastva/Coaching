"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UserInfo } from "@/types";

interface AuthContextType {
  user: UserInfo | null;
  login: (user: UserInfo) => void;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAdmin: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("pcc_user");
    if (stored) setUser(JSON.parse(stored));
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
    <AuthContext.Provider value={{ user, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
