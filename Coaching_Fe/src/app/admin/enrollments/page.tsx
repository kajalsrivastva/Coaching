"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Enrollment } from "@/types";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function AdminEnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEnrollments = async () => {
    try {
      const res = await api.get(endpoints.enrollment.list);
      setEnrollments(res.data.responseData ?? []);
    } catch { toast.error("Failed to load enrollments."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchEnrollments(); }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.put(endpoints.enrollment.updateStatus, { enrollmentId: id, status });
      toast.success(`Status updated to ${status}`);
      fetchEnrollments();
    } catch { toast.error("Update failed."); }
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
                {["Student Info", "Course & Batch", "Contact Details", "Applied Date", "Status", "Actions"].map(h => (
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
                      {e.courseName}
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
                      {e.status !== "Rejected" && (
                        <button 
                          onClick={() => updateStatus(e.id, "Rejected")} 
                          className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100"
                        >
                          Reject
                        </button>
                      )}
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
    </div>
  );
}
