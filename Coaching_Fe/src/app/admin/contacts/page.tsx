"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { ContactQuery } from "@/types";
import toast from "react-hot-toast";

const statusColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-yellow-100 text-yellow-700",
  Resolved: "bg-green-100 text-green-700",
};

export default function AdminContactsPage() {
  const [queries, setQueries] = useState<ContactQuery[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchQueries = async () => {
    try {
      const res = await api.get(endpoints.contact.list);
      setQueries(res.data.responseData ?? []);
    } catch { toast.error("Failed to load."); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchQueries(); }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.put(endpoints.contact.updateStatus, { id, status });
      toast.success("Status updated.");
      fetchQueries();
    } catch { toast.error("Update failed."); }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-black text-gray-800 mb-6">Contact Queries ({queries.length})</h1>
      <div className="space-y-4">
        {queries.map((q) => (
          <div key={q.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-start">
            <div>
              <p className="font-bold text-gray-800">{q.name} <span className="text-gray-400 font-normal text-sm">— {q.phone}</span></p>
              <p className="text-gray-600 mt-1">{q.message}</p>
              <p className="text-xs text-gray-400 mt-2">{new Date(q.createdDate).toLocaleString()}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[q.status] ?? ""}`}>{q.status}</span>
              <div className="flex gap-2">
                {q.status === "New" && <button onClick={() => updateStatus(q.id, "Contacted")} className="text-xs bg-yellow-500 text-white px-2 py-1 rounded">Mark Contacted</button>}
                {q.status !== "Resolved" && <button onClick={() => updateStatus(q.id, "Resolved")} className="text-xs bg-green-500 text-white px-2 py-1 rounded">Resolve</button>}
              </div>
            </div>
          </div>
        ))}
        {queries.length === 0 && <p className="text-center py-8 text-gray-400">No queries yet.</p>}
      </div>
    </div>
  );
}
