"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { ContactQuery } from "@/types";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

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

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this contact query?")) return;
    try {
      await api.delete(endpoints.contact.delete(id));
      toast.success("Query deleted successfully!");
      fetchQueries();
    } catch { toast.error("Failed to delete query."); }
  };

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-black text-gray-800 mb-6 tracking-tight">Contact Queries ({queries.length})</h1>
      <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary text-white">
              <tr>
                {["Sender Info", "Message", "Received Date", "Status", "Actions"].map(h => (
                  <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {queries.map((q) => (
                <tr key={q.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-800">{q.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{q.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 font-medium line-clamp-2 max-w-xs">{q.message}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-medium">
                    {new Date(q.createdDate).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${statusColors[q.status] ?? ""}`}>
                      {q.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      {q.status === "New" && (
                        <button 
                          onClick={() => updateStatus(q.id, "Contacted")} 
                          className="px-3 py-1.5 bg-yellow-50 text-yellow-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-yellow-100 transition-all border border-yellow-100"
                        >
                          Mark Contacted
                        </button>
                      )}
                      {q.status !== "Resolved" && (
                        <button 
                          onClick={() => updateStatus(q.id, "Resolved")} 
                          className="px-3 py-1.5 bg-green-50 text-green-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-green-100 transition-all border border-green-100"
                        >
                          Resolve
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(q.id)} 
                        className="p-1.5 text-gray-400 hover:text-red-500 transition-colors bg-gray-50 hover:bg-red-50 rounded-lg"
                        title="Delete Query"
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
        {queries.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 font-medium">No contact queries found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
