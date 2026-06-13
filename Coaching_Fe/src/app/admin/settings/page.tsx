"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { SiteSetting } from "@/types";
import toast from "react-hot-toast";
import { useSiteSettings } from "@/context/SiteSettingsContext";
import { 
  UploadCloud, Image, Save, Globe, Phone, Info, 
  Sparkles, RefreshCw, Eye, AlertCircle 
} from "lucide-react";

export default function AdminSettingsPage() {
  const { refreshSettings } = useSiteSettings();
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);



  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(endpoints.siteSettings.list);
        const data: SiteSetting[] = res.data.responseData ?? [];
        setSettings(data);
        const map: Record<string, string> = {};
        data.forEach((s) => (map[s.settingKey] = s.settingValue));
        setValues(map);
      } catch { 
        toast.error("Failed to load settings."); 
      } finally { 
        setLoading(false); 
      }
    };
    fetch();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put(endpoints.siteSettings.bulkUpdate, {
        settings: Object.entries(values).map(([settingKey, settingValue]) => ({ settingKey, settingValue })),
      });
      await refreshSettings();
      toast.success("Settings saved successfully!");
    } catch { 
      toast.error("Save failed."); 
    } finally { 
      setSaving(false); 
    }
  };

  const handleImageUpload = async (key: string, file: File) => {
    setUploadingKey(key);
    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const res = await api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      const fileUrl = res.data.url;
      setValues((prev) => ({ ...prev, [key]: fileUrl }));
      toast.success("Image uploaded successfully!");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Image upload failed.";
      toast.error(msg);
    } finally {
      setUploadingKey(null);
    }
  };


  // Resolve absolute path from backend for live preview
  const getAbsoluteUrl = (path?: string) => {
    if (!path) return "";
    if (path.startsWith("http") || path.startsWith("data:")) return path;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://localhost:7133/api";
    const baseUrl = apiUrl.replace("/api", "");
    return `${baseUrl}${path}`;
  };

  const groups = [...new Set(settings.map((s) => s.group))];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="animate-spin h-8 w-8 text-primary" />
          <p className="text-gray-400 text-sm font-semibold">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={18} className="text-gold fill-gold animate-pulse" />
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Configuration Dashboard</h1>
          </div>
          <p className="text-gray-500 text-xs font-semibold">
            Customize notification tickers, images, highlights, and contact information.
          </p>
        </div>
        <button 
          onClick={handleSave} 
          disabled={saving} 
          className="btn-primary disabled:opacity-60 shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2 px-6 py-3.5 rounded-2xl"
        >
          {saving ? (
            <>
              <RefreshCw className="animate-spin" size={16} />
              Saving Settings...
            </>
          ) : (
            <>
              <Save size={16} />
              Save All Changes
            </>
          )}
        </button>
      </div>

      <div className="space-y-8">
        


        {/* Dynamic Settings Groups */}
        {groups.map((group) => (
          <div 
            key={group} 
            className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/40 border border-gray-100/80 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <div className="bg-primary/5 px-8 py-5 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-6 bg-gold rounded-full" />
                <h2 className="text-lg font-black text-primary capitalize tracking-wide">{group} Configuration</h2>
              </div>
              <span className="bg-primary/10 text-primary text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                {group}
              </span>
            </div>

            <div className="p-8 space-y-6">
              {settings.filter((s) => s.group === group).map((s) => {
                const isImageKey = s.settingKey.includes("photo") || s.settingKey.includes("image") || s.settingKey.includes("logo");
                const currentValue = values[s.settingKey] ?? "";

                return (
                  <div key={s.settingKey} className="group/item border-b border-gray-50 last:border-b-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-end mb-2">
                      <label className="block text-sm font-black text-gray-700">{s.description}</label>
                      <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest group-hover/item:text-primary transition-colors">
                        {s.settingKey}
                      </span>
                    </div>

                    {isImageKey ? (
                      <div className="grid md:grid-cols-5 gap-6 items-center">
                        {/* Live Image Preview */}
                        <div className="md:col-span-1 flex justify-center">
                          <div className="w-24 h-24 rounded-2xl bg-gray-50 border border-gray-100 overflow-hidden relative shadow-inner flex items-center justify-center">
                            {currentValue ? (
                              <>
                                <img 
                                  src={getAbsoluteUrl(currentValue)} 
                                  alt="Preview" 
                                  className="w-full h-full object-cover" 
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                  <Eye size={16} className="text-white" />
                                </div>
                              </>
                            ) : (
                              <Image size={28} className="text-gray-300" />
                            )}
                          </div>
                        </div>

                        {/* File Selector & text input */}
                        <div className="md:col-span-4 space-y-3">
                          <div className="flex gap-3">
                            <input
                              value={currentValue}
                              onChange={(e) => setValues({ ...values, [s.settingKey]: e.target.value })}
                              className="flex-1 border-gray-200 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary text-sm transition-all bg-gray-50/50 hover:bg-white"
                              placeholder="Pasted image URL or upload file..."
                            />
                            
                            <label className="bg-primary hover:bg-primary-dark text-white cursor-pointer px-5 py-3.5 rounded-2xl font-bold text-sm transition-colors flex items-center gap-2 shadow-lg shadow-primary/10 flex-shrink-0">
                              {uploadingKey === s.settingKey ? (
                                <RefreshCw className="animate-spin" size={16} />
                              ) : (
                                <UploadCloud size={16} />
                              )}
                              Upload Image
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                disabled={uploadingKey !== null}
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) handleImageUpload(s.settingKey, file);
                                }}
                              />
                            </label>
                          </div>
                          <p className="text-[10px] font-semibold text-gray-400 flex items-center gap-1.5 px-1">
                            <Info size={11} className="text-blue-500" />
                            Paste an image URL directly or upload an image from your local system.
                          </p>
                        </div>
                      </div>
                    ) : s.settingKey.includes("text") || s.settingKey.includes("highlights") || s.settingKey.includes("description") ? (
                      <div>
                        <textarea
                          rows={s.settingKey.includes("highlights") ? 2 : 4}
                          value={currentValue}
                          onChange={(e) => setValues({ ...values, [s.settingKey]: e.target.value })}
                          className="w-full border-gray-200 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary text-sm transition-all bg-gray-50/50 hover:bg-white resize-none"
                          placeholder={s.settingKey.includes("highlights") ? "Use | to separate points (e.g. Point 1 | Point 2 | Point 3)" : ""}
                        />
                        {s.settingKey.includes("highlights") && (
                          <div className="bg-blue-50 text-blue-700/80 p-3 rounded-xl text-xs font-semibold mt-2 flex items-start gap-2">
                            <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                            <span>
                              Use the pipe symbol (<strong>|</strong>) to separate your teacher highlights or bullet points (e.g. 10+ years experience | Concept-based coaching).
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <input
                        value={currentValue}
                        onChange={(e) => setValues({ ...values, [s.settingKey]: e.target.value })}
                        className="w-full border-gray-200 rounded-2xl px-5 py-3.5 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary text-sm transition-all bg-gray-50/50 hover:bg-white"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
