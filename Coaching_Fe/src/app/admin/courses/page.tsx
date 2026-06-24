"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Course } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";

const emptyForm = { 
  title: "", 
  description: "", 
  shortDescription: "", 
  subject: "", 
  className: "", 
  fee: 0, 
  feeType: "One-Time",
  duration: "", 
  totalSeats: 0, 
  badgeText: "", 
  displayOrder: 0,
  mode: "Both",
  highlightPoints: "",
  schedule: "",
  liveClassLink: ""
};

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
      const payload = { 
        ...form, 
        fee: form.fee === "" ? null : Number(form.fee), 
        totalSeats: form.totalSeats === "" ? null : Number(form.totalSeats), 
        displayOrder: form.displayOrder === "" ? null : Number(form.displayOrder) 
      };

      if (editId) {
        await api.put(endpoints.courses.update(editId), payload);
        toast.success("Course updated!");
      } else {
        await api.post(endpoints.courses.create, payload);
        toast.success("Course created!");
      }
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      fetchCourses();
    } catch { toast.error("Operation failed. Please ensure Title is filled."); }
  };

  const handleEdit = (c: Course) => {
    setForm({ 
      title: c.title, 
      description: c.description || "", 
      shortDescription: c.shortDescription || "", 
      subject: c.subject, 
      className: c.className, 
      fee: c.fee, 
      duration: c.duration || "", 
      totalSeats: c.totalSeats || 0, 
      badgeText: c.badgeText || "", 
      displayOrder: c.displayOrder || 0,
      mode: c.mode || "Both",
      highlightPoints: c.highlightPoints || "",
      schedule: c.schedule || "",
      liveClassLink: c.liveClassLink || ""
    });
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

      {showForm ? (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit Course" : "New Course"}</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            {[
              { label: "Course Title *", key: "title", type: "text", placeholder: "e.g. Class 10th Math" },
              { label: "Class *", key: "className", type: "select" },
              { label: "Fee (₹)", key: "fee", type: "number", placeholder: "0" },
              { label: "Fee Type *", key: "feeType", type: "select" },
              { label: "Duration", key: "duration", type: "text", placeholder: "e.g. 1 Year" },
              { label: "Total Seats", key: "totalSeats", type: "number", placeholder: "0" },
              { label: "Badge (Optional)", key: "badgeText", type: "text", placeholder: "e.g. New Batch" },
              { label: "Display Order", key: "displayOrder", type: "number", placeholder: "0" },
              { label: "Mode (Online/Offline/Both)", key: "mode", type: "text", placeholder: "Both" },
              { label: "Live Class Link (Optional)", key: "liveClassLink", type: "text", placeholder: "https://..." },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{f.label}</label>
                {f.key === "className" ? (
                  <div className="relative">
                    <select
                      required
                      value={(form as any)[f.key]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm bg-white transition-all shadow-sm appearance-none"
                    >
                      <option value="">-- Select Class --</option>
                      {["Class 9", "Class 10", "Class 11", "Class 12", "Other"].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                ) : f.key === "feeType" ? (
                  <div className="relative">
                    <select
                      required
                      value={(form as any)[f.key]}
                      onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm bg-white transition-all shadow-sm appearance-none"
                    >
                      <option value="One-Time">One-Time Fee</option>
                      <option value="Monthly">Monthly Fee</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                ) : (
                  <input
                    type={f.type} required={f.label.includes("*")}
                    value={(form as any)[f.key]}
                    placeholder={f.placeholder}
                    onChange={(e) => setForm({ ...form, [f.key]: f.type === "number" ? +e.target.value : e.target.value })}
                    className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm"
                  />
                )}
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Short Description *</label>
              <input required value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm" placeholder="Briefly describe what students will learn..." />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Schedule Details</label>
              <input value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm" placeholder="e.g. Mon-Fri, 4:00 PM - 5:30 PM" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Highlight Points (Use | to separate)</label>
              <textarea value={form.highlightPoints} onChange={(e) => setForm({ ...form, highlightPoints: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm resize-none" placeholder="Point 1 | Point 2 | Point 3" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Description</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm resize-none" placeholder="Detailed information about the course..." />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-4 border-t border-gray-50">
              <button type="submit" className="btn-primary px-10">Save Course</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary text-white">
              <tr>
                {["Course Title", "Class", "Subject", "Fee", "Duration", "Badge", "Actions"].map(h => (
                  <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4 font-bold text-gray-800">{c.title}</td>
                  <td className="px-6 py-4">
                    <span className="bg-primary/5 text-primary text-[10px] font-bold px-3 py-1 rounded-lg border border-primary/5">
                      {c.className}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{c.subject}</td>
                  <td className="px-6 py-4 font-black text-gray-800">₹{c.fee}</td>
                  <td className="px-6 py-4 text-gray-500">{c.duration}</td>
                  <td className="px-6 py-4">
                    {c.badgeText ? (
                      <span className="bg-gold text-primary text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                        {c.badgeText}
                      </span>
                    ) : (
                      <span className="text-gray-300 text-[10px]">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      <button 
                        onClick={() => handleEdit(c)} 
                        className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 border border-blue-100/50 shadow-sm"
                        title="Edit Course"
                      >
                        <Pencil size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(c.id)} 
                        className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 border border-red-100/50 shadow-sm"
                        title="Delete Course"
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
        {courses.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus size={24} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium">No courses found. Add your first course!</p>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
