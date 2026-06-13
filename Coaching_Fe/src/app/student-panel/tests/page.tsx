"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { PlayCircle, Clock, CheckCircle, Lock } from "lucide-react";
import Link from "next/link";

export default function StudentTestsPage() {
  const [tests, setTests] = useState<any[]>([]);
  const [attempts, setAttempts] = useState<any[]>([]);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [testsRes, attemptsRes, enrollRes] = await Promise.all([
        api.get(endpoints.mockTest.list),
        api.get(endpoints.mockTest.myAttempts),
        api.get(endpoints.enrollment.myEnrollments)
      ]);

      setTests(testsRes.data.responseData || []);
      setAttempts(attemptsRes.data.responseData || []);
      setEnrollments((enrollRes.data.responseData || []).filter((e: any) => e.status === "Approved" || e.status === "APPROVED"));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
          Mock Tests
        </h1>
        <p className="text-gray-500 mt-2">Take online tests and track your performance.</p>
      </div>

      {loading ? (
        <div className="text-center p-12 animate-pulse text-gray-500 font-bold">Loading tests...</div>
      ) : tests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-2">No tests available</h3>
          <p className="text-gray-500">There are currently no mock tests assigned to your courses.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map(t => {
            const isEnrolled = enrollments.some(e => 
              e.courseName === t.courseTitle && 
              (!t.batchId || e.batchId === t.batchId)
            );
            const attempt = attempts.find(a => a.mockTestId === t.id);

            return (
              <div key={t.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-blue-50 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {t.courseClassName ? `[${t.courseClassName}] ` : ""}{t.courseTitle}
                  </span>
                  {t.batchName && (
                    <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {t.batchName}
                    </span>
                  )}
                  {!isEnrolled && (
                    <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Lock size={12}/> Locked
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-xl mb-2 text-gray-900 line-clamp-2">{t.title}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">{t.description}</p>

                <div className="flex gap-4 text-sm text-gray-600 mb-6 font-semibold bg-gray-50 p-3 rounded-xl">
                  <span className="flex items-center gap-1"><Clock size={16}/> {t.durationMinutes} mins</span>
                  <span className="flex items-center gap-1"><CheckCircle size={16}/> {t.totalMarks} Marks</span>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100">
                  {!isEnrolled ? (
                    <button disabled className="w-full bg-gray-100 text-gray-500 py-3 rounded-xl font-bold cursor-not-allowed flex items-center justify-center gap-2">
                      <Lock size={18}/> Course Not Enrolled
                    </button>
                  ) : attempt?.submittedAt ? (
                    <div className={`border rounded-xl p-4 text-center ${attempt.isPassed ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                      <p className={`font-bold mb-1 ${attempt.isPassed ? 'text-green-800' : 'text-red-800'}`}>
                        {attempt.isPassed ? 'Passed' : 'Failed'}
                      </p>
                      <p className={`font-black text-2xl ${attempt.isPassed ? 'text-green-600' : 'text-red-600'}`}>
                        {attempt.score} <span className={`text-sm font-medium ${attempt.isPassed ? 'text-green-700' : 'text-red-700'}`}>/ {t.totalMarks}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1 font-semibold">Passing Marks: {attempt.passingMarks}</p>
                    </div>
                  ) : (
                    <Link href={`/student-panel/tests/${t.id}/take`} className="w-full bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-light shadow-md shadow-primary/20 transition-all">
                      <PlayCircle size={20} /> {attempt ? "Resume Test" : "Start Test"}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
