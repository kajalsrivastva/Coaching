"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Testimonial } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Star } from "lucide-react";

const emptyForm = { studentName: "", classYear: "", score: "", content: "", rating: 5, displayOrder: 0, isFeatured: false };

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const fetchTestimonials = async () => {
    try {
      const res = await api.get(endpoints.testimonials.list);
      setTestimonials(res.data.responseData ?? []);
    } catch { toast.error("Failed to load."); }
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(endpoints.testimonials.update(editId), form);
        toast.success("Updated!");
      } else {
        await api.post(endpoints.testimonials.create, form);
        toast.success("Created!");
      }
      setShowForm(false); setEditId(null); setForm(emptyForm);
      fetchTestimonials();
    } catch { toast.error("Failed."); }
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
        <h1 className="text-2xl font-black text-gray-800">Testimonials</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Testimonial
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit" : "New"} Testimonial</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Student Name *</label>
              <input required value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Class & Year</label>
              <input value={form.classYear} onChange={(e) => setForm({ ...form, classYear: e.target.value })} placeholder="Class 12th, 2025" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Score</label>
              <input value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} placeholder="Physics: 95/100" className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Rating (1-5)</label>
              <input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: +e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Content *</label>
              <textarea required rows={3} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="featured" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              <label htmlFor="featured" className="text-sm">Featured on homepage</label>
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="btn-primary">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white rounded-xl shadow p-5">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold">{t.studentName}</p>
                <p className="text-xs text-gray-400">{t.classYear} · {t.score}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} className="text-gold fill-gold" />)}
              </div>
            </div>
            <p className="text-sm text-gray-600 italic mb-3">"{t.content}"</p>
            {t.isFeatured && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Featured</span>}
            <div className="flex gap-2 mt-3">
              <button onClick={() => { setForm({ studentName: t.studentName, classYear: t.classYear, score: t.score, content: t.content, rating: t.rating, displayOrder: t.displayOrder, isFeatured: t.isFeatured }); setEditId(t.id); setShowForm(true); }} className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => handleDelete(t.id)} className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <Trash2 size={12} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
