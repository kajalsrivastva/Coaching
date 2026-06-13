"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Calendar, CheckCircle, XCircle } from "lucide-react";

export default function StudentAttendancePage() {
  const [attendanceList, setAttendanceList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyAttendance();
  }, []);

  const fetchMyAttendance = async () => {
    try {
      const res = await api.get(endpoints.attendance.myAttendance);
      setAttendanceList(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const totalClasses = attendanceList.length;
  const presentCount = attendanceList.filter(a => a.status === "Present").length;
  const percentage = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <Calendar size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Attendance</h1>
          <p className="text-gray-500">Track your class presence</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
          <span className="text-gray-500 font-semibold mb-2">Total Classes</span>
          <span className="text-3xl font-black text-gray-900">{totalClasses}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
          <span className="text-gray-500 font-semibold mb-2">Present</span>
          <span className="text-3xl font-black text-green-600">{presentCount}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-50 opacity-50"></div>
          <span className="text-primary font-semibold mb-2 relative z-10">Percentage</span>
          <span className="text-3xl font-black text-primary relative z-10">{percentage}%</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-100 font-bold text-gray-700 flex justify-between">
          <span>Date</span>
          <span>Status</span>
        </div>
        <div className="divide-y divide-gray-50">
          {loading ? (
            <div className="p-8 text-center text-gray-500 font-medium animate-pulse">Loading attendance...</div>
          ) : attendanceList.length === 0 ? (
            <div className="p-8 text-center text-gray-500 font-medium">No attendance records found.</div>
          ) : (
            attendanceList.map((record, idx) => (
              <div key={idx} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                <span className="font-semibold text-gray-800">
                  {new Date(record.date).toLocaleDateString('en-IN', {
                    weekday: 'long', year: 'numeric', month: 'short', day: 'numeric'
                  })}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${
                  record.status === "Present" ? "bg-green-100 text-green-700" : "bg-red-50 text-red-600"
                }`}>
                  {record.status === "Present" ? <CheckCircle size={14}/> : <XCircle size={14}/>}
                  {record.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
