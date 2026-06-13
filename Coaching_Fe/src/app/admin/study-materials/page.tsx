"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import toast from "react-hot-toast";
import { Plus, Trash2, FileText, Link as LinkIcon, FileCheck } from "lucide-react";

export default function AdminStudyMaterialsPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    courseId: "",
    title: "",
    description: "",
    type: "PDF",
    accessMode: "Both",
    displayOrder: 0,
    fileUrl: "",
    isPremium: true,
    batchId: ""
  });
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const [batches, setBatches] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>("");
  const uniqueClasses = Array.from(new Set(courses.map(c => c.className).filter(Boolean))).sort();

  useEffect(() => {
    fetchCourses();
    fetchMaterials();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api.get(endpoints.courses.list);
      setCourses(res.data.responseData || []);
    } catch {
      toast.error("Failed to load courses");
    }
  };

  const fetchMaterials = async () => {
    try {
      const res = await api.get(endpoints.studyMaterials.list);
      setMaterials(res.data.responseData || []);
    } catch {
      toast.error("Failed to load materials");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.courseId) return toast.error("Please select a course");
    
    setLoading(true);
    try {
      let finalFileUrl = form.fileUrl;

      // Handle file upload if Type is PDF or Notes and a file is selected
      if (uploadFile && (form.type === "PDF" || form.type === "Notes")) {
        const formData = new FormData();
        formData.append("file", uploadFile);
        const uploadRes = await api.post(endpoints.upload, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        finalFileUrl = uploadRes.data.url;
      }

      if (!finalFileUrl) {
        setLoading(false);
        return toast.error("Please provide a File URL or upload a file.");
      }

      const requestData = {
        courseId: parseInt(form.courseId),
        title: form.title,
        description: form.description,
        type: form.type,
        accessMode: form.accessMode,
        displayOrder: form.displayOrder,
        fileUrl: finalFileUrl,
        isPremium: form.isPremium,
        batchId: form.batchId ? parseInt(form.batchId) : null
      };

      if (editingId) {
        await api.put(endpoints.studyMaterials.update(editingId), requestData);
        toast.success("Study material updated successfully!");
      } else {
        await api.post(endpoints.studyMaterials.create, requestData);
        toast.success("Study material added successfully!");
      }
      
      setShowForm(false);
      setEditingId(null);
      setForm({ courseId: "", title: "", description: "", type: "PDF", accessMode: "Both", displayOrder: 0, fileUrl: "", isPremium: true, batchId: "" });
      setUploadFile(null);
      fetchMaterials();
    } catch (err) {
      toast.error(editingId ? "Failed to update study material" : "Failed to add study material");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (m: any) => {
    setForm({
      courseId: m.courseId.toString(),
      title: m.title,
      description: m.description || "",
      type: m.type,
      accessMode: m.accessMode,
      displayOrder: m.displayOrder,
      fileUrl: m.fileUrl,
      isPremium: m.isPremium,
      batchId: m.batchId ? m.batchId.toString() : ""
    });
    const course = courses.find(c => c.id === m.courseId);
    setSelectedClass(course?.className || "");
    if (m.courseId) {
      api.get(endpoints.batches.byCourse(m.courseId.toString())).then(res => setBatches(res.data.responseData || []));
    }
    setEditingId(m.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this material?")) return;
    try {
      await api.delete(endpoints.studyMaterials.delete(id));
      toast.success("Deleted successfully");
      fetchMaterials();
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-gray-800">Study Materials ({materials.length})</h1>
        <button onClick={() => {
          if (showForm) {
            setShowForm(false);
            setEditingId(null);
          } else {
            setForm({ courseId: "", title: "", description: "", type: "PDF", accessMode: "Both", displayOrder: 0, fileUrl: "", isPremium: true, batchId: "" });
            setSelectedClass("");
            setBatches([]);
            setEditingId(null);
            setShowForm(true);
          }
        }} className="btn-primary flex items-center gap-2">
          {showForm ? "Close Form" : <><Plus size={18} /> Add Material</>}
        </button>
      </div>

      {showForm ? (
        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 mb-8 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-xl font-bold mb-6 text-primary">{editingId ? "Edit Material" : "Upload New Material"}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Class (Optional)</label>
                <select value={selectedClass} onChange={e => {
                  setSelectedClass(e.target.value);
                  setForm({...form, courseId: "", batchId: ""});
                  setBatches([]);
                }} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm">
                  <option value="">-- All Classes --</option>
                  {uniqueClasses.map(cls => <option key={cls as string} value={cls as string}>{cls as string}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Course *</label>
                <select required value={form.courseId} onChange={(e) => {
                  const cid = e.target.value;
                  setForm({ ...form, courseId: cid, batchId: "" });
                  const course = courses.find(c => c.id.toString() === cid);
                  if (course?.className) setSelectedClass(course.className);
                  if (cid) {
                    api.get(endpoints.batches.byCourse(cid)).then(res => setBatches(res.data.responseData || []));
                  } else {
                    setBatches([]);
                  }
                }} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm">
                  <option value="">Select a course...</option>
                  {courses.filter(c => !selectedClass || c.className === selectedClass).map(c => <option key={c.id} value={c.id}>{c.className ? `[${c.className}] ` : ""}{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Batch (Optional)</label>
                <select value={form.batchId} onChange={e => setForm({...form, batchId: e.target.value})} disabled={!form.courseId} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm disabled:opacity-50">
                  <option value="">-- All Batches --</option>
                  {batches.map(b => <option key={b.id} value={b.id}>{b.batchName}</option>)}
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Title *</label>
              <input required type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Chapter 1 Notes" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm" />
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm">
                  <option value="PDF">PDF Document</option>
                  <option value="Notes">Notes (Image/Doc)</option>
                  <option value="Video">Video Link</option>
                  <option value="Link">External Link</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Access Mode</label>
                <select value={form.accessMode} onChange={(e) => setForm({ ...form, accessMode: e.target.value })} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm">
                  <option value="Both">Both (App & Web)</option>
                  <option value="Online">Online Only</option>
                  <option value="Offline">Offline Download</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: +e.target.value })} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Premium Content? 🔒</label>
                <div className="flex items-center h-full pb-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={form.isPremium} onChange={(e) => setForm({ ...form, isPremium: e.target.checked })} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    <span className="ml-3 text-sm font-medium text-gray-600">{form.isPremium ? "Locked" : "Free/Demo"}</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <label className="block text-sm font-semibold text-blue-900 mb-3">File / Link Source *</label>
              
              {form.type === "Video" || form.type === "Link" ? (
                <input required type="url" value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} placeholder="https://youtube.com/..." className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm" />
              ) : (
                <div className="space-y-3">
                  <input type="file" onChange={(e) => setUploadFile(e.target.files?.[0] || null)} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200" accept=".pdf,.doc,.docx,.jpg,.png" />
                  <p className="text-xs text-blue-800 font-bold px-2">OR provide an external link below:</p>
                  <input type="url" value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} placeholder="External PDF Link (optional)" className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm" />
                </div>
              )}
            </div>

            <button disabled={loading} type="submit" className="btn-primary w-full py-3.5 rounded-xl font-bold shadow-lg disabled:opacity-50">
              {loading ? "Saving..." : (editingId ? "Update Material" : "Save Material")}
            </button>
          </form>
        </div>
      ) : (
      <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">Title</th>
              <th className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">Course</th>
              <th className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">Type</th>
              <th className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">Access</th>
              <th className="px-6 py-5 text-right font-bold uppercase tracking-wider text-[10px]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {materials.map((m) => (
              <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-bold text-gray-800">{m.title}</td>
                <td className="px-6 py-4 text-gray-600">
                  {m.courseTitle || `Course ID: ${m.courseId}`}
                  {m.batchName && <span className="ml-2 bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold block mt-1 w-fit">{m.batchName}</span>}
                </td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 w-fit">
                    {m.type === "PDF" ? <FileText size={14} /> : m.type === "Video" ? <LinkIcon size={14} /> : <FileCheck size={14} />}
                    {m.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {m.isPremium ? (
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">🔒 Premium</span>
                  ) : (
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded border border-green-200">✅ Free</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-2 items-center">
                  <a href={m.fileUrl.startsWith('http') ? m.fileUrl : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api','')}${m.fileUrl}`} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline text-xs font-bold mr-2">View File</a>
                  <button onClick={() => handleEdit(m)} className="text-gray-500 hover:text-primary p-2 transition-colors font-semibold text-xs border border-gray-200 rounded-md">Edit</button>
                  <button onClick={() => handleDelete(m.id)} className="text-red-500 hover:text-red-700 p-2"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
            {materials.length === 0 && (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-gray-500 font-medium">No study materials found. Upload one to get started!</td></tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
      )}
    </div>
  );
}
