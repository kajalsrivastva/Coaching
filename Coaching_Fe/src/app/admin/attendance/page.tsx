"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Check, X, Calendar, Search, Users, Save } from "lucide-react";

export default function AdminAttendancePage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");

  const uniqueClasses = Array.from(new Set(courses.map(c => c.className).filter(Boolean))).sort();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [attendanceData, setAttendanceData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      fetchBatches(selectedCourse);
    } else {
      setBatches([]);
      setSelectedBatch("");
    }
  }, [selectedCourse]);

  const fetchCourses = async () => {
    try {
      const res = await api.get(endpoints.courses.list);
      setCourses(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchBatches = async (courseId: string) => {
    try {
      const res = await api.get(endpoints.batches.byCourse(courseId));
      setBatches(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  const loadAttendance = async () => {
    if (!selectedBatch || !selectedDate) return alert("Please select batch and date");
    setLoading(true);
    try {
      // Load all students in batch
      const enRes = await api.get(endpoints.enrollment.byBatch(selectedBatch));
      const students = (enRes.data.responseData || []).filter((e: any) => e.status === "Approved" || e.status === "APPROVED");
      
      // Load existing attendance
      const attRes = await api.get(endpoints.attendance.byBatch(Number(selectedBatch), selectedDate));
      const existing = attRes.data.responseData || [];

      // Merge
      const merged = students.map((s: any) => {
        const found = existing.find((a: any) => a.enrollmentId === s.id);
        return {
          enrollmentId: s.id,
          studentName: s.studentName,
          status: found ? found.status : "Present", // default to Present
          remarks: found ? found.remarks : ""
        };
      });

      setAttendanceData(merged);
    } catch (e) {
      console.error(e);
      alert("Failed to load attendance data");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = (enrollmentId: number) => {
    setAttendanceData(prev => prev.map(a => 
      a.enrollmentId === enrollmentId 
        ? { ...a, status: a.status === "Present" ? "Absent" : "Present" }
        : a
    ));
  };

  const handleSave = async () => {
    if (!selectedBatch || !selectedDate || attendanceData.length === 0) return;
    setIsSaving(true);
    try {
      await api.post(endpoints.attendance.mark, {
        batchId: Number(selectedBatch),
        date: selectedDate,
        students: attendanceData
      });
      alert("Attendance saved successfully!");
    } catch (e) {
      console.error(e);
      alert("Failed to save attendance");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
          <Calendar className="text-primary" size={32} />
          Attendance Management
        </h1>
        <p className="text-gray-500 mt-2">Mark and view daily attendance for student batches.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Select Class</label>
          <select 
            value={selectedClass} 
            onChange={(e) => {
              setSelectedClass(e.target.value);
              setSelectedCourse("");
              setSelectedBatch("");
            }}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
          >
            <option value="">-- All Classes --</option>
            {uniqueClasses.map(cls => <option key={cls as string} value={cls as string}>{cls as string}</option>)}
          </select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Select Course</label>
          <select 
            value={selectedCourse} 
            onChange={(e) => {
              setSelectedCourse(e.target.value);
              setSelectedBatch("");
            }}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
          >
            <option value="">-- Select Course --</option>
            {courses.filter(c => !selectedClass || c.className === selectedClass).map(c => <option key={c.id} value={c.id}>{c.className ? `[${c.className}] ` : ""}{c.title}</option>)}
          </select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Select Batch</label>
          <select 
            value={selectedBatch} 
            onChange={(e) => setSelectedBatch(e.target.value)}
            disabled={!selectedCourse}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
          >
            <option value="">-- Select Batch --</option>
            {batches.map(b => <option key={b.id} value={b.id}>{b.batchName}</option>)}
          </select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date</label>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        <button 
          onClick={loadAttendance}
          disabled={loading || !selectedBatch}
          className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-light transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? "Loading..." : <><Search size={20} /> Load Students</>}
        </button>
      </div>

      {attendanceData.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Users className="text-primary" />
              Student List
            </h2>
            <div className="flex gap-4 text-sm font-medium">
              <span className="text-green-600 flex items-center gap-1"><Check size={16}/> Present: {attendanceData.filter(a => a.status === 'Present').length}</span>
              <span className="text-red-500 flex items-center gap-1"><X size={16}/> Absent: {attendanceData.filter(a => a.status === 'Absent').length}</span>
            </div>
          </div>
          
          <div className="divide-y divide-gray-50">
            {attendanceData.map((student, idx) => (
              <div key={student.enrollmentId} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{student.studentName}</h3>
                    <p className="text-xs text-gray-500">ID: {student.enrollmentId}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleStatusToggle(student.enrollmentId)}
                    className={`w-24 py-2 rounded-lg font-bold text-sm transition-all flex justify-center items-center gap-1
                      ${student.status === "Present" 
                        ? "bg-green-100 text-green-700 shadow-inner" 
                        : "bg-red-50 text-red-600 border border-red-200"}`}
                  >
                    {student.status === "Present" ? <><Check size={16}/> Present</> : <><X size={16}/> Absent</>}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-light transition-all shadow-lg shadow-primary/30 flex items-center gap-2"
            >
              {isSaving ? "Saving..." : <><Save size={20} /> Save Attendance</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
