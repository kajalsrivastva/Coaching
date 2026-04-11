"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Testimonial } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Star, User, Upload, X } from "lucide-react";

const emptyForm = { 
  studentName: "", 
  classYear: "", 
  physicsScore: "", 
  mathScore: "", 
  totalScore: "", 
  content: "", 
  rating: 5, 
  displayOrder: 0, 
  isFeatured: false, 
  photo: null as File | null 
};

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState<string | null>(null);

  const fetchTestimonials = async () => {
    try {
      const res = await api.get(endpoints.testimonials.list);
      setTestimonials(res.data.responseData ?? []);
    } catch { toast.error("Failed to load."); }
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, photo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      if (form.studentName) formData.append("studentName", form.studentName);
      if (form.classYear) formData.append("classYear", form.classYear);
      if (form.physicsScore) formData.append("physicsScore", form.physicsScore);
      if (form.mathScore) formData.append("mathScore", form.mathScore);
      if (form.totalScore) formData.append("totalScore", form.totalScore);
      if (form.content) formData.append("content", form.content);
      
      formData.append("rating", (form.rating || 5).toString());
      formData.append("displayOrder", (form.displayOrder || 0).toString());
      formData.append("isFeatured", (form.isFeatured || false).toString());
      
      if (form.photo) {
        formData.append("photo", form.photo);
      }

      const config = { headers: { "Content-Type": "multipart/form-data" } };

      if (editId) {
        await api.put(endpoints.testimonials.update(editId), formData, config);
        toast.success("Updated!");
      } else {
        await api.post(endpoints.testimonials.create, formData, config);
        toast.success("Created!");
      }
      setShowForm(false); setEditId(null); setForm(emptyForm); setPreview(null);
      fetchTestimonials();
    } catch { toast.error("Failed. Please ensure all fields are correct."); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete?")) return;
    try {
      await api.delete(endpoints.testimonials.delete(id));
      toast.success("Deleted.");
      fetchTestimonials();
    } catch { toast.error("Failed."); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">Toppers & Testimonials ({testimonials.length})</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setPreview(null); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add New Student Record
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 bg-primary rounded-full" />
            <h2 className="text-xl font-bold text-gray-800">{editId ? "Edit" : "Add New"} Student Result</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Student Name *</label>
                <input required value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. Rahul Kumar" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Class *</label>
                <select 
                  required 
                  value={form.classYear.split(',')[0]} 
                  onChange={(e) => setForm({ ...form, classYear: `${e.target.value}${form.classYear.includes(',') ? ',' + form.classYear.split(',')[1] : ''}` })}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm bg-white"
                >
                  <option value="">-- Select Class --</option>
                  <option value="Class 10th">Class 10th</option>
                  <option value="Class 12th">Class 12th</option>
                  <option value="JEE/NEET">JEE/NEET</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Year</label>
                <input 
                  value={form.classYear.includes(',') ? form.classYear.split(',')[1].trim() : ""} 
                  onChange={(e) => setForm({ ...form, classYear: `${form.classYear.split(',')[0]}, ${e.target.value}` })} 
                  placeholder="e.g. 2025" 
                  className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Physics Score</label>
                <input value={form.physicsScore} onChange={(e) => setForm({ ...form, physicsScore: e.target.value })} placeholder="e.g. 95/100" className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Math Score</label>
                <input value={form.mathScore} onChange={(e) => setForm({ ...form, mathScore: e.target.value })} placeholder="e.g. 98/100" className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Total Score / %</label>
                <input value={form.totalScore} onChange={(e) => setForm({ ...form, totalScore: e.target.value })} placeholder="e.g. 96.5%" className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm font-bold text-primary" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Student Photo</label>
                <div className="flex items-center gap-4">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
                      {preview ? (
                        <img src={preview} className="w-full h-full object-cover" />
                      ) : (
                        <Upload className="text-gray-300" size={24} />
                      )}
                    </div>
                    {preview && (
                      <button type="button" onClick={() => { setPreview(null); setForm({ ...form, photo: null }); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <X size={12} />
                      </button>
                    )}
                  </div>
                  <div className="flex-1">
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="photo-upload" />
                    <label htmlFor="photo-upload" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 cursor-pointer transition-all">
                      <Upload size={16} /> Choose Photo
                    </label>
                    <p className="text-[10px] text-gray-400 mt-2 font-medium">Recommended: Square image, max 2MB</p>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: +e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Message / Content *</label>
              <textarea required rows={3} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm resize-none" placeholder="Student's feedback or achievement details..." />
            </div>

            <div className="flex items-center gap-3 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100 w-fit">
              <input type="checkbox" id="featured" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary" />
              <label htmlFor="featured" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">Show as Topper on Homepage</label>
            </div>

            <div className="flex gap-4 pt-4 border-t border-gray-50">
              <button type="submit" className="btn-primary px-10 py-3.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Save Record</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-8 py-3.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary text-white">
              <tr>
                {["Student", "Class & Year", "Physics", "Math", "Total", "Featured", "Actions"].map(h => (
                  <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {testimonials.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center overflow-hidden border border-primary/10">
                        {t.imageUrl ? (
                          <img src={`${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${t.imageUrl}`} alt={t.studentName} className="w-full h-full object-cover" />
                        ) : (
                          <User size={20} className="text-primary/20" />
                        )}
                      </div>
                      <p className="font-bold text-gray-800">{t.studentName}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{t.classYear}</td>
                  <td className="px-6 py-4 text-gray-500">{t.physicsScore || "-"}</td>
                  <td className="px-6 py-4 text-gray-500">{t.mathScore || "-"}</td>
                  <td className="px-6 py-4 font-black text-primary">{t.totalScore || "-"}</td>
                  <td className="px-6 py-4">
                    {t.isFeatured ? (
                      <span className="bg-green-50 text-green-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-green-100">Topper</span>
                    ) : (
                      <span className="text-gray-300 text-[10px]">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      <button 
                        onClick={() => { 
                          setForm({ 
                            studentName: t.studentName, 
                            classYear: t.classYear || "", 
                            physicsScore: t.physicsScore || "", 
                            mathScore: t.mathScore || "", 
                            totalScore: t.totalScore || "", 
                            content: t.content, 
                            rating: t.rating, 
                            displayOrder: t.displayOrder, 
                            isFeatured: t.isFeatured, 
                            photo: null 
                          }); 
                          setEditId(t.id); 
                          setShowForm(true); 
                          setPreview(t.imageUrl ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${t.imageUrl}` : null);
                        }} 
                        className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 border border-blue-100/50 shadow-sm"
                        title="Edit Record"
                      >
                        <Pencil size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(t.id)} 
                        className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 border border-red-100/50 shadow-sm"
                        title="Delete Record"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {testimonials.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={24} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium">No student records found. Add your first topper!</p>
          </div>
        )}
      </div>
    </div>
  );
}
