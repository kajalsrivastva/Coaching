"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Enrollment, Batch } from "@/types";
import toast from "react-hot-toast";
import { Edit2, X, Save, Trash2, DollarSign } from "lucide-react";
import { PaymentManagerModal } from "@/components/PaymentManagerModal";

const statusColors: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function AdminEnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  const [editModalData, setEditModalData] = useState<Enrollment | null>(null);
  const [paymentModalData, setPaymentModalData] = useState<Enrollment | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      const [enrollRes, batchRes] = await Promise.all([
        api.get(endpoints.enrollment.list),
        api.get(endpoints.batches.list)
      ]);
      setEnrollments(enrollRes.data.responseData ?? []);
      setBatches(batchRes.data.responseData ?? []);
    } catch { toast.error("Failed to load data."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.put(endpoints.enrollment.updateStatus, { enrollmentId: id, status });
      toast.success(`Status updated to ${status}`);
      fetchData();
    } catch { toast.error("Update failed."); }
  };

  const handleEditSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editModalData) return;
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      await api.put(endpoints.enrollment.update(editModalData.id), data);
      toast.success("Enrollment updated successfully!");
      setEditModalData(null);
      fetchData();
    } catch { toast.error("Failed to update enrollment"); }
    finally { setIsSubmitting(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this enrollment?")) return;
    try {
      await api.delete(endpoints.enrollment.delete(id));
      toast.success("Enrollment deleted successfully!");
      fetchData();
    } catch { toast.error("Failed to delete enrollment"); }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-black text-gray-800 mb-6 tracking-tight">Student Enrollments ({enrollments.length})</h1>
      <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary text-white">
              <tr>
                {["Student Info", "Course & Batch", "Contact Details", "Applied Date", "Payment Status", "Status", "Actions"].map(h => (
                  <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {enrollments.map((e) => (
                <tr key={e.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-800">{e.studentName}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Parent: {e.parentName}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-primary/5 text-primary text-[10px] font-bold px-3 py-1 rounded-lg border border-primary/5">
                      {(e as any).courseClassName ? `[${(e as any).courseClassName}] ` : ""}{e.courseName}
                    </span>
                    <p className="text-[10px] text-gray-400 font-medium mt-1">{e.batchName}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700 font-medium">{e.phone}</p>
                    <p className="text-[10px] text-gray-400 truncate max-w-[150px]">{e.email}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-medium">
                    {new Date(e.createdDate).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col items-start gap-1">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${e.paymentStatus === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {e.paymentStatus || 'Pending'}
                      </span>
                      <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">{(e as any).paymentMode}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${statusColors[e.status] ?? ""}`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      {e.status !== "Approved" && (
                        <button 
                          onClick={() => updateStatus(e.id, "Approved")} 
                          className="px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-green-100 transition-all border border-green-100"
                        >
                          Approve
                        </button>
                      )}
                        <button 
                          onClick={() => setPaymentModalData(e)}
                          className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all border border-blue-100 flex items-center gap-1"
                        >
                          <DollarSign size={12} /> Manage Payments
                        </button>
                      {e.status !== "Rejected" && (
                        <button 
                          onClick={() => updateStatus(e.id, "Rejected")} 
                          className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100"
                        >
                          Reject
                        </button>
                      )}
                      <button 
                        onClick={() => setEditModalData(e)} 
                        className="p-1.5 text-gray-400 hover:text-primary transition-colors bg-gray-50 hover:bg-primary/10 rounded-lg"
                        title="Edit Details"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(e.id)} 
                        className="p-1.5 text-gray-400 hover:text-red-500 transition-colors bg-gray-50 hover:bg-red-50 rounded-lg"
                        title="Delete Enrollment"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {enrollments.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 font-medium">No enrollments yet.</p>
          </div>
        )}
      </div>

      {editModalData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-primary px-6 py-5 flex items-center justify-between">
              <h3 className="text-white font-black text-lg">Edit Enrollment</h3>
              <button onClick={() => setEditModalData(null)} className="text-white/70 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Batch</label>
                  <select required name="batchId" defaultValue={editModalData.batchId} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all appearance-none">
                    {batches.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.courseClassName ? `[${b.courseClassName}] ` : ""}{b.courseName} - {b.batchName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Student Name</label>
                  <input required name="studentName" defaultValue={editModalData.studentName} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Parent Name</label>
                  <input required name="parentName" defaultValue={editModalData.parentName} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Phone</label>
                  <input required name="phone" defaultValue={editModalData.phone} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Email</label>
                  <input required type="email" name="email" defaultValue={editModalData.email} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Address</label>
                  <input required name="address" defaultValue={editModalData.address} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Previous Class</label>
                  <input name="previousClass" defaultValue={editModalData.previousClass} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-4 py-2 text-sm font-medium focus:border-primary focus:bg-white outline-none transition-all" />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setEditModalData(null)} className="flex-1 px-4 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-light transition-all flex justify-center items-center gap-2">
                  <Save size={18} /> {isSubmitting ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Manager Modal */}
      {paymentModalData && (
        <PaymentManagerModal 
          enrollment={paymentModalData} 
          onClose={() => setPaymentModalData(null)} 
          onUpdate={fetchData} 
        />
      )}
    </div>
  );
}
