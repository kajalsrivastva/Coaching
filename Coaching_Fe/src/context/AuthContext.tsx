"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { UserInfo } from "@/types";

interface AuthContextType {
  user: UserInfo | null;
  isAdmin: boolean;
  hydrated: boolean;
  login: (user: UserInfo) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserInfo>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  hydrated: false,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    try {
      const isAdminRoute = pathname?.startsWith("/admin");
      const storageKey = isAdminRoute ? "pcc_admin_user" : "pcc_user";
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        setUser(null);
      }
    } catch {}
    setHydrated(true);
  }, [pathname]);

  const login = (userData: UserInfo) => {
    const isAdminUser = userData.userRoles?.includes("Admin");
    const tokenKey = isAdminUser ? "pcc_admin_token" : "pcc_token";
    const userKey = isAdminUser ? "pcc_admin_user" : "pcc_user";
    
    localStorage.setItem(tokenKey, userData.token);
    localStorage.setItem(userKey, JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    const isAdminRoute = pathname?.startsWith("/admin");
    const tokenKey = isAdminRoute ? "pcc_admin_token" : "pcc_token";
    const userKey = isAdminRoute ? "pcc_admin_user" : "pcc_user";
    
    localStorage.removeItem(tokenKey);
    localStorage.removeItem(userKey);
    setUser(null);
  };

  const updateUser = (updates: Partial<UserInfo>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates } as UserInfo;
    const isAdminUser = updatedUser.userRoles?.includes("Admin");
    const userKey = isAdminUser ? "pcc_admin_user" : "pcc_user";
    
    localStorage.setItem(userKey, JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const isAdmin = user?.userRoles?.includes("Admin") ?? false;

  return (
    <AuthContext.Provider value={{ user, isAdmin, hydrated, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
