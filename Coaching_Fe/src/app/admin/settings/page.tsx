"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { SiteSetting } from "@/types";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(endpoints.siteSettings.list);
        const data: SiteSetting[] = res.data.responseData ?? [];
        setSettings(data);
        const map: Record<string, string> = {};
        data.forEach((s) => (map[s.settingKey] = s.settingValue));
        setValues(map);
      } catch { toast.error("Failed to load settings."); }
      finally { setLoading(false); }
    };
    fetch();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put(endpoints.siteSettings.bulkUpdate, {
        settings: Object.entries(values).map(([settingKey, settingValue]) => ({ settingKey, settingValue })),
      });
      toast.success("Settings saved successfully!");
    } catch { toast.error("Save failed."); }
    finally { setSaving(false); }
  };

  const groups = [...new Set(settings.map((s) => s.group))];

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-gray-800">Site Settings</h1>
        <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? "Saving..." : "Save All Changes"}
        </button>
      </div>

      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group} className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-primary px-8 py-4 flex items-center gap-3">
              <div className="w-1.5 h-6 bg-gold rounded-full" />
              <h2 className="text-lg font-bold text-white capitalize tracking-wide">{group} Configuration</h2>
            </div>
            <div className="p-8 space-y-6">
              {settings.filter((s) => s.group === group).map((s) => (
                <div key={s.settingKey} className="group/item">
                  <div className="flex justify-between items-end mb-2">
                    <label className="block text-sm font-bold text-gray-700">{s.description}</label>
                    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest group-hover/item:text-primary transition-colors">{s.settingKey}</span>
                  </div>
                  {s.settingKey.includes("text") || s.settingKey.includes("highlights") ? (
                    <textarea
                      rows={s.settingKey.includes("highlights") ? 2 : 4}
                      value={values[s.settingKey] ?? ""}
                      onChange={(e) => setValues({ ...values, [s.settingKey]: e.target.value })}
                      className="w-full border-gray-200 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary text-sm transition-all bg-gray-50/50 hover:bg-white resize-none"
                      placeholder={s.settingKey.includes("highlights") ? "Use | to separate points (e.g. Point 1 | Point 2)" : ""}
                    />
                  ) : (
                    <input
                      value={values[s.settingKey] ?? ""}
                      onChange={(e) => setValues({ ...values, [s.settingKey]: e.target.value })}
                      className="w-full border-gray-200 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary text-sm transition-all bg-gray-50/50 hover:bg-white"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
