"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Course } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, X, Image as ImageIcon } from "lucide-react";

import MultiSelectDropdown from "@/components/ui/MultiSelectDropdown";

const emptyForm = { 
  title: "", 
  description: "", 
  shortDescription: "", 
  subject: "", 
  className: "", 
  fee: 0, 
  feeType: "One-Time",
  duration: "", 
  badgeText: "", 
  displayOrder: 0,
  mode: "Both",
  highlightPoints: "",
  imageUrl: "",
  isPublished: true,
  isComboCourse: false
};

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  
  // Tag States
  const [classTags, setClassTags] = useState<string[]>([]);
  const [subjectTags, setSubjectTags] = useState<string[]>([]);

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
        className: classTags.join(", "),
        subject: subjectTags.join(", "),
        fee: form.fee === "" || form.fee === 0 ? null : Number(form.fee), 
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
      setClassTags([]);
      setSubjectTags([]);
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
      fee: c.fee || 0, 
      feeType: c.feeType || "One-Time",
      duration: c.duration || "", 
      badgeText: c.badgeText || "", 
      displayOrder: c.displayOrder || 0,
      mode: c.mode || "Both",
      highlightPoints: c.highlightPoints || "",
      imageUrl: c.imageUrl || "",
      isPublished: c.isPublished ?? true,
      isComboCourse: c.isComboCourse ?? false
    });
    setClassTags(c.className ? c.className.split(",").map(x=>x.trim()).filter(Boolean) : []);
    setSubjectTags(c.subject ? c.subject.split(",").map(x=>x.trim()).filter(Boolean) : []);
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
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setClassTags([]); setSubjectTags([]); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Course
        </button>
      </div>

      {showForm ? (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit Course" : "New Course"}</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            
            <div className="md:col-span-2 flex gap-4 items-center">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({...form, isPublished: e.target.checked})} className="w-5 h-5 accent-primary" />
                Publish Course
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700 ml-6">
                <input type="checkbox" checked={form.isComboCourse} onChange={(e) => setForm({...form, isComboCourse: e.target.checked})} className="w-5 h-5 accent-primary" />
                Is this a Combo Course?
              </label>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Course Title *</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm" placeholder="e.g. Target NEET 2024" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Class(es) *</label>
              <MultiSelectDropdown tags={classTags} setTags={setClassTags} placeholder="Type class & press Enter" suggestions={["Class 9", "Class 10", "Class 11", "Class 12", "Dropper", "UPSC"]} />
            </div>

            <div className="relative z-40">
              <label className="block text-sm font-semibold text-gray-700 mb-1">{form.isComboCourse ? "Subjects (Combo)" : "Subject"}</label>
              <MultiSelectDropdown tags={subjectTags} setTags={setSubjectTags} placeholder="Type subject & press Enter" suggestions={["Math", "Physics", "Chemistry", "Biology", "English", "Science"]} />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Fee (₹)</label>
              <input type="number" value={form.fee} onChange={(e) => setForm({ ...form, fee: +e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm" placeholder="0" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Fee Type</label>
              <select value={form.feeType} onChange={(e) => setForm({ ...form, feeType: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 bg-white text-sm shadow-sm outline-none">
                <option value="One-Time">One-Time Fee</option>
                <option value="Monthly">Monthly Fee</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Duration</label>
              <input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm" placeholder="e.g. 1 Year" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Mode</label>
              <select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 bg-white text-sm shadow-sm outline-none">
                <option value="Both">Both (Hybrid)</option>
                <option value="Online">Online Only</option>
                <option value="Offline">Offline Only</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Badge Text</label>
              <input value={form.badgeText} onChange={(e) => setForm({ ...form, badgeText: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm" placeholder="e.g. Best Seller" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Course Thumbnail URL</label>
              <div className="flex gap-2 items-center">
                <ImageIcon className="text-gray-400" />
                <input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} className="flex-1 border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm" placeholder="https://..." />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Short Description *</label>
              <input required value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm" placeholder="Briefly describe what students will learn..." />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Highlight Points (Use | to separate)</label>
              <input value={form.highlightPoints} onChange={(e) => setForm({ ...form, highlightPoints: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm transition-all shadow-sm" placeholder="Point 1 | Point 2 | Point 3" />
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
                {["Course Title", "Status", "Class", "Subject", "Fee", "Duration", "Actions"].map(h => (
                  <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {c.imageUrl ? <img src={c.imageUrl} alt="Thumbnail" className="w-10 h-10 rounded-lg object-cover bg-gray-100" /> : <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs font-bold">Img</div>}
                      <span className="font-bold text-gray-800">{c.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-lg border ${c.isPublished ? 'bg-green-50 text-green-600 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                      {c.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-primary/5 text-primary text-[10px] font-bold px-3 py-1 rounded-lg border border-primary/5 max-w-[120px] truncate block">
                      {c.className || "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium max-w-[150px] truncate">{c.subject || "-"}</td>
                  <td className="px-6 py-4 font-black text-gray-800">₹{c.fee || 0}</td>
                  <td className="px-6 py-4 text-gray-500">{c.duration}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      <button onClick={() => handleEdit(c)} className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 border border-blue-100/50 shadow-sm" title="Edit Course">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 border border-red-100/50 shadow-sm" title="Delete Course">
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
