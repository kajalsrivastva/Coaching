"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Batch, Course } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil } from "lucide-react";

const emptyForm = { batchName: "", courseId: 0, startDate: "", endDate: "", totalSeats: 0, status: "Upcoming" };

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
      const payload = { ...form, courseId: +form.courseId, totalSeats: +form.totalSeats };
      if (editId) {
        await api.put(endpoints.batches.update(editId), payload);
        toast.success("Batch updated!");
      } else {
        await api.post(endpoints.batches.create, payload);
        toast.success("Batch created!");
      }
      setShowForm(false); setEditId(null); setForm(emptyForm);
      fetchData();
    } catch { toast.error("Failed."); }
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
        <button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Batch
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">{editId ? "Edit" : "New"} Batch</h2>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Batch Name *</label>
              <input required value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Course *</label>
              <select required value={form.courseId} onChange={(e) => setForm({ ...form, courseId: +e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                <option value={0}>-- Select Course --</option>
                {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Start Date *</label>
              <input type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End Date</label>
              <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Total Seats</label>
              <input type="number" value={form.totalSeats} onChange={(e) => setForm({ ...form, totalSeats: +e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Upcoming</option>
                <option>Active</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="btn-primary">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              {["Batch Name", "Course", "Start Date", "Seats", "Status", "Actions"].map(h => (
                <th key={h} className="px-4 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {batches.map((b, i) => (
              <tr key={b.id} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                <td className="px-4 py-3 font-medium">{b.batchName}</td>
                <td className="px-4 py-3 text-gray-500">{b.courseName}</td>
                <td className="px-4 py-3">{new Date(b.startDate).toLocaleDateString()}</td>
                <td className="px-4 py-3">{b.filledSeats}/{b.totalSeats}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[b.status] ?? ""}`}>{b.status}</span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => { setForm({ batchName: b.batchName, courseId: b.courseId, startDate: b.startDate.split("T")[0], endDate: b.endDate?.split("T")[0] ?? "", totalSeats: b.totalSeats, status: b.status }); setEditId(b.id); setShowForm(true); }} className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg flex items-center gap-1">
                    <Pencil size={12} /> Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {batches.length === 0 && <p className="text-center py-8 text-gray-400">No batches yet.</p>}
      </div>
    </div>
  );
}
