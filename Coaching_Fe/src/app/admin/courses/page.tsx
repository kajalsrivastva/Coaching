"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Course } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

const emptyForm = { title: "", description: "", shortDescription: "", subject: "", className: "", fee: 0, duration: "", totalSeats: 0, badgeText: "", displayOrder: 0 };

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    try {
      const res = await api.get(endpoints.courses.list);
      setCourses(res.data.responseData ?? []);
    } catch { toast.error("Failed to load courses."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(endpoints.courses.update(editId), form);
        toast.success("Course updated!");
      } else {
        await api.post(endpoints.courses.create, form);
        toast.success("Course created!");
      }
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      fetchCourses();
    } catch { toast.error("Operation failed."); }
  };

  const handleEdit = (c: Course) => {
    setForm({ title: c.title, description: c.description, shortDescription: c.shortDescription, subject: c.subject, className: c.className, fee: c.fee, duration: c.duration, totalSeats: c.totalSeats, badgeText: c.badgeText, displayOrder: c.displayOrder });
    setEditId(c.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this course?")) return;
    try {
      await api.delete(endpoints.courses.delete(id));
      toast.success("Deleted.");
      fetchCourses();
    } catch { toast.error("Delete failed."); }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-gray-800">Courses ({courses.length})</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Course
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit Course" : "New Course"}</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            {[
              { label: "Title", key: "title", type: "text" },
              { label: "Subject (Physics/Math/Combo)", key: "subject", type: "text" },
              { label: "Class Name (Class 11/12)", key: "className", type: "text" },
              { label: "Duration", key: "duration", type: "text" },
              { label: "Fee (₹)", key: "fee", type: "number" },
              { label: "Total Seats", key: "totalSeats", type: "number" },
              { label: "Badge Text", key: "badgeText", type: "text" },
              { label: "Display Order", key: "displayOrder", type: "number" },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-medium mb-1">{f.label}</label>
                <input
                  type={f.type} required={["title", "subject", "className"].includes(f.key)}
                  value={(form as any)[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: f.type === "number" ? +e.target.value : e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Short Description</label>
              <input value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Full Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none" />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="btn-primary">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((c) => (
          <div key={c.id} className="bg-white rounded-xl shadow p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-800">{c.title}</h3>
              {c.badgeText && <span className="bg-accent text-white text-xs px-2 py-0.5 rounded-full">{c.badgeText}</span>}
            </div>
            <p className="text-sm text-gray-500 mb-3">{c.shortDescription}</p>
            <div className="flex justify-between text-sm text-gray-600 mb-4">
              <span>₹{c.fee}</span>
              <span>{c.totalSeats} seats</span>
              <span>{c.duration}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(c)} className="flex items-center gap-1 text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => handleDelete(c.id)} className="flex items-center gap-1 text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-100">
                <Trash2 size={12} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
