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
      <h1 className="text-2xl font-black text-gray-800 mb-6">Enrollments ({enrollments.length})</h1>
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              {["Student", "Course/Batch", "Phone", "Email", "Date", "Status", "Actions"].map(h => (
                <th key={h} className="px-4 py-3 text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e, i) => (
              <tr key={e.id} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                <td className="px-4 py-3 font-medium">{e.studentName}</td>
                <td className="px-4 py-3 text-gray-500">{e.courseName}<br /><span className="text-xs">{e.batchName}</span></td>
                <td className="px-4 py-3">{e.phone}</td>
                <td className="px-4 py-3">{e.email}</td>
                <td className="px-4 py-3 text-gray-400">{new Date(e.createdDate).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[e.status] ?? ""}`}>
                    {e.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {e.status !== "Approved" && (
                      <button onClick={() => updateStatus(e.id, "Approved")} className="text-xs bg-green-500 text-white px-2 py-1 rounded">Approve</button>
                    )}
                    {e.status !== "Rejected" && (
                      <button onClick={() => updateStatus(e.id, "Rejected")} className="text-xs bg-red-500 text-white px-2 py-1 rounded">Reject</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {enrollments.length === 0 && <p className="text-center py-8 text-gray-400">No enrollments yet.</p>}
      </div>
    </div>
  );
}
