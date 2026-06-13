"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Batch, Course } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Layers, Trash2 } from "lucide-react";

const emptyForm = { batchName: "", courseId: 0, startDate: "", endDate: "", totalSeats: 0, status: "Upcoming" };

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedClass, setSelectedClass] = useState("");

  const uniqueClasses = Array.from(new Set(courses.map(c => c.className).filter(Boolean))).sort();

  const fetchData = async () => {
    try {
      const [bRes, cRes] = await Promise.all([api.get(endpoints.batches.list), api.get(endpoints.courses.list)]);
      setBatches(bRes.data.responseData ?? []);
      setCourses(cRes.data.responseData ?? []);
    } catch { toast.error("Failed to load."); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { 
        ...form, 
        courseId: Number(form.courseId), 
        totalSeats: Number(form.totalSeats),
        endDate: form.endDate === "" ? null : form.endDate
      };
      if (editId) {
        await api.put(endpoints.batches.update(editId), payload);
        toast.success("Batch updated!");
      } else {
        await api.post(endpoints.batches.create, payload);
        toast.success("Batch created!");
      }
      setShowForm(false); setEditId(null); setForm(emptyForm); setSelectedClass("");
      fetchData();
    } catch { toast.error("Failed to save batch. Please check required fields."); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this batch?")) return;
    try {
      await api.delete(endpoints.batches.delete(id));
      toast.success("Batch deleted!");
      fetchData();
    } catch { toast.error("Failed to delete batch."); }
  };

  const statusColors: Record<string, string> = {
    Upcoming: "bg-blue-100 text-blue-700",
    Active: "bg-green-100 text-green-700",
    Completed: "bg-gray-100 text-gray-700",
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-gray-800">Batches</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setSelectedClass(""); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Batch
        </button>
      </div>

      {showForm ? (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit" : "New"} Batch</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Batch Name *</label>
              <input required value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. Morning Batch A" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Select Class (Optional)</label>
              <div className="relative">
                <select 
                  value={selectedClass} 
                  onChange={(e) => {
                    const cls = e.target.value;
                    setSelectedClass(cls);
                    if (cls) {
                      const currentCourse = courses.find(c => c.id === form.courseId);
                      if (currentCourse && currentCourse.className !== cls) {
                        setForm({ ...form, courseId: 0 });
                      }
                    }
                  }} 
                  className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm appearance-none"
                >
                  <option value="">-- All Classes --</option>
                  {uniqueClasses.map((cls) => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Select Course *</label>
              <div className="relative">
                <select 
                  required 
                  value={form.courseId} 
                  onChange={(e) => {
                    const cid = +e.target.value;
                    setForm({ ...form, courseId: cid });
                    const selectedCourse = courses.find(c => c.id === cid);
                    if (selectedCourse && selectedCourse.className) {
                      setSelectedClass(selectedCourse.className);
                    }
                  }} 
                  className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm appearance-none"
                >
                  <option value={0}>-- Select Course --</option>
                  {courses
                    .filter((c) => !selectedClass || c.className === selectedClass)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} {c.className ? `(${c.className})` : ""}
                      </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Start Date *</label>
              <input type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Total Seats *</label>
              <input type="number" required value={form.totalSeats || ""} onChange={(e) => setForm({ ...form, totalSeats: +e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. 50" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Batch Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm appearance-none">
                <option>Upcoming</option>
                <option>Active</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-3 pt-4 border-t border-gray-50">
              <button type="submit" className="btn-primary px-10">Save Batch</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary text-white">
              <tr>
                {["Batch Name", "Course", "Start Date", "Seats", "Status", "Actions"].map(h => (
                  <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {batches.map((b, i) => (
                <tr key={b.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4 font-bold text-gray-800">{b.batchName}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1 items-start">
                      <span className="bg-primary/5 text-primary text-[10px] font-bold px-3 py-1 rounded-lg border border-primary/5">
                        {b.courseName}
                      </span>
                      {b.courseClassName && (
                        <span className="text-[10px] font-semibold text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md">
                          Class: {b.courseClassName}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{new Date(b.startDate).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${b.filledSeats >= b.totalSeats ? 'bg-red-400' : 'bg-green-400'}`} 
                          style={{ width: `${Math.min((b.filledSeats / b.totalSeats) * 100, 100)}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-gray-400">{b.filledSeats}/{b.totalSeats}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${statusColors[b.status] ?? ""}`}>{b.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      <button 
                        onClick={() => { 
                          setForm({ 
                            batchName: b.batchName, 
                            courseId: b.courseId, 
                            startDate: b.startDate.split("T")[0], 
                            endDate: b.endDate?.split("T")[0] ?? "", 
                            totalSeats: b.totalSeats || 0, 
                            status: b.status 
                          }); 
                          setSelectedClass(b.courseClassName ?? "");
                          setEditId(b.id); 
                          setShowForm(true); 
                        }} 
                        className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all border border-blue-100/50 shadow-sm"
                        title="Edit Batch"
                      >
                        <Pencil size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(b.id)} 
                        className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all border border-red-100/50 shadow-sm"
                        title="Delete Batch"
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
        {batches.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Layers size={24} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium">No batches found</p>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
