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

      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group} className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-primary capitalize mb-4">{group} Settings</h2>
            <div className="space-y-4">
              {settings.filter((s) => s.group === group).map((s) => (
                <div key={s.settingKey}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{s.description}</label>
                  <input
                    value={values[s.settingKey] ?? ""}
                    onChange={(e) => setValues({ ...values, [s.settingKey]: e.target.value })}
                    className="w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                  <p className="text-xs text-gray-400 mt-1">Key: {s.settingKey}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
