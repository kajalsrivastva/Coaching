"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Batch, Course } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Layers, Trash2, Link as LinkIcon, Users, Calendar } from "lucide-react";

const emptyForm = { 
  batchName: "", 
  courseId: 0, 
  startDate: "", 
  endDate: "", 
  totalSeats: 0, 
  status: "Upcoming",
  schedule: "",
  liveClassLink: "",
  instructorName: "",
  enrollmentDeadline: ""
};

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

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
        endDate: form.endDate === "" ? null : form.endDate,
        enrollmentDeadline: form.enrollmentDeadline === "" ? null : form.enrollmentDeadline
      };
      if (editId) {
        await api.put(endpoints.batches.update(editId), payload);
        toast.success("Batch updated!");
      } else {
        await api.post(endpoints.batches.create, payload);
        toast.success("Batch created!");
      }
      setShowForm(false); setEditId(null); setForm(emptyForm);
      fetchData();
    } catch { toast.error("Failed to save batch. Please check required fields."); }
  };

  const handleEdit = (b: Batch) => {
    setForm({ 
      batchName: b.batchName, 
      courseId: b.courseId, 
      startDate: b.startDate ? b.startDate.split("T")[0] : "", 
      endDate: b.endDate ? b.endDate.split("T")[0] : "", 
      totalSeats: b.totalSeats || 0, 
      status: b.status,
      schedule: b.schedule || "",
      liveClassLink: b.liveClassLink || "",
      instructorName: b.instructorName || "",
      enrollmentDeadline: b.enrollmentDeadline ? b.enrollmentDeadline.split("T")[0] : ""
    });
    setEditId(b.id);
    setShowForm(true);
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
    Upcoming: "bg-blue-100 text-blue-700 border-blue-200",
    Active: "bg-green-100 text-green-700 border-green-200",
    Completed: "bg-gray-100 text-gray-700 border-gray-200",
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-gray-800">Batches ({batches.length})</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Batch
        </button>
      </div>

      {showForm ? (
        <div className="bg-white rounded-2xl shadow p-6 mb-6 animate-in slide-in-from-top-4 duration-300">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit" : "New"} Batch</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
            
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Select Course *</label>
              <select required value={form.courseId} onChange={(e) => setForm({ ...form, courseId: Number(e.target.value) })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm">
                <option value={0} disabled>-- Select Course --</option>
                {courses.filter(c => c.isPublished).map(c => (
                  <option key={c.id} value={c.id}>{c.title} ({c.className || "All"})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Batch Name *</label>
              <input required value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. Morning Batch A" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Instructor Name (Optional)</label>
              <input value={form.instructorName} onChange={(e) => setForm({ ...form, instructorName: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. Subodh Sir" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Schedule / Timings *</label>
              <input required value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. Mon-Wed-Fri, 4:00 PM" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Total Seats (Capacity) *</label>
              <input required type="number" value={form.totalSeats} onChange={(e) => setForm({ ...form, totalSeats: +e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. 50" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Start Date *</label>
              <input required type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">End Date (Expected)</label>
              <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Enrollment Deadline (Admission Closes On)</label>
              <input type="date" value={form.enrollmentDeadline} onChange={(e) => setForm({ ...form, enrollmentDeadline: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Batch Status *</label>
              <select required value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm">
                <option value="Upcoming">Upcoming</option>
                <option value="Active">Active / Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Live Class Link (Zoom/Meet)</label>
              <input value={form.liveClassLink} onChange={(e) => setForm({ ...form, liveClassLink: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="https://..." />
            </div>

            <div className="md:col-span-2 flex gap-3 pt-4 border-t border-gray-50">
              <button type="submit" className="btn-primary px-10">Save Batch</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batches.map(b => (
            <div key={b.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/30 transition-all group flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 line-clamp-1">{b.batchName}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${statusColors[b.status] || "bg-gray-100 text-gray-600"}`}>
                      {b.status}
                    </span>
                  </div>
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                  <button onClick={() => handleEdit(b)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={14} /></button>
                  <button onClick={() => handleDelete(b.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-3 mb-4 flex-1">
                <div className="text-xs font-semibold text-primary mb-1 line-clamp-1">{b.courseName}</div>
                <div className="text-xs text-gray-500 font-medium">Class: {b.courseClassName || "N/A"}</div>
                {b.instructorName && <div className="text-xs text-gray-500 font-medium mt-1">Instructor: <span className="text-gray-700">{b.instructorName}</span></div>}
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex flex-col bg-blue-50/50 p-2.5 rounded-xl border border-blue-50">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><Calendar size={10}/> Start</span>
                  <span className="text-xs font-semibold text-gray-800">{new Date(b.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex flex-col bg-green-50/50 p-2.5 rounded-xl border border-green-50">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1"><Users size={10}/> Seats</span>
                  <span className="text-xs font-semibold text-gray-800">{b.filledSeats} / {b.totalSeats}</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 flex items-center justify-between mt-auto">
                <div className="text-xs font-medium text-gray-500 flex items-center gap-1">
                  <Calendar size={12} className="text-primary"/>
                  <span className="line-clamp-1 max-w-[120px]">{b.schedule || "No schedule"}</span>
                </div>
                {b.liveClassLink && (
                  <a href={b.liveClassLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">
                    <LinkIcon size={10}/> Join Link
                  </a>
                )}
              </div>

              {b.enrollmentDeadline && (
                <div className="mt-3 text-[10px] text-red-500 font-bold flex items-center justify-center gap-1 bg-red-50 rounded py-1">
                  Admission Closes: {new Date(b.enrollmentDeadline).toLocaleDateString()}
                </div>
              )}
            </div>
          ))}

          {batches.length === 0 && !showForm && (
            <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Layers size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">No Batches Yet</h3>
              <p className="text-gray-400 font-medium mb-4">Create your first batch to start enrolling students.</p>
              <button onClick={() => setShowForm(true)} className="btn-primary inline-flex items-center gap-2">
                <Plus size={18}/> Create Batch
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
