"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import api, { endpoints } from "@/lib/api";
import { SiteSetting } from "@/types";

interface SiteSettingsContextType {
  settings: Record<string, string>;
  loading: boolean;
  refreshSettings: () => Promise<void>;
}

const SiteSettingsContext = createContext<SiteSettingsContextType>({
  settings: {},
  loading: true,
  refreshSettings: async () => {},
});

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const res = await api.get(endpoints.siteSettings.list);
      const data: SiteSetting[] = res.data.responseData ?? [];
      const map: Record<string, string> = {};
      data.forEach((s) => {
        map[s.settingKey] = s.settingValue;
      });
      setSettings(map);
    } catch (err) {
      console.error("Error fetching site settings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SiteSettingsContext.Provider value={{ settings, loading, refreshSettings: fetchSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export const useSiteSettings = () => useContext(SiteSettingsContext);
