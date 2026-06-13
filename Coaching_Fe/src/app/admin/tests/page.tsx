"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Plus, Edit, Trash2, Clock, CheckCircle } from "lucide-react";

export default function AdminTestsPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [tests, setTests] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
  const [isViewQuestionsModalOpen, setIsViewQuestionsModalOpen] = useState(false);
  const [viewQuestionsData, setViewQuestionsData] = useState<any[]>([]);
  const [selectedTestId, setSelectedTestId] = useState<number | null>(null);
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
  const [allAttempts, setAllAttempts] = useState<any[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({
    id: 0,
    courseId: "",
    title: "",
    description: "",
    durationMinutes: "30",
    totalMarks: "100",
    passingMarks: "40",
    batchId: ""
  });

  const [formData, setFormData] = useState({
    courseId: "",
    title: "",
    description: "",
    durationMinutes: "30",
    totalMarks: "100",
    passingMarks: "40",
    batchId: ""
  });

  const [batches, setBatches] = useState<any[]>([]);

  const [selectedClass, setSelectedClass] = useState<string>("");
  const uniqueClasses = Array.from(new Set(courses.map(c => c.className).filter(Boolean))).sort();

  const [questionData, setQuestionData] = useState({
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctOption: "A",
    marks: "1"
  });

  const [isEditQuestionModalOpen, setIsEditQuestionModalOpen] = useState(false);
  const [editQuestionData, setEditQuestionData] = useState({
    id: 0,
    questionText: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctOption: "A",
    marks: "1"
  });

  const fetchTests = async () => {
    try {
      const res = await api.get(endpoints.mockTest.list);
      setTests(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAllAttempts = async () => {
    try {
      const res = await api.get(endpoints.mockTest.allAttempts);
      setAllAttempts(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchTests();
    fetchAllAttempts();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api.get(endpoints.courses.list);
      setCourses(res.data.responseData || []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateTest = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post(endpoints.mockTest.create, {
        courseId: Number(formData.courseId),
        title: formData.title,
        description: formData.description,
        durationMinutes: Number(formData.durationMinutes),
        totalMarks: Number(formData.totalMarks),
        passingMarks: Number(formData.passingMarks),
        batchId: formData.batchId ? Number(formData.batchId) : null
      });
      if (res.data.responseCode === 200) {
        setIsModalOpen(false);
        fetchTests();
        alert("Test Created!");
        setFormData({ courseId: "", title: "", description: "", durationMinutes: "30", totalMarks: "100", passingMarks: "40", batchId: "" });
      } else {
        alert(res.data.responseMessage || "Failed to create test");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to create test");
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.put(`/test/${editFormData.id}`, {
        courseId: Number(editFormData.courseId),
        title: editFormData.title,
        description: editFormData.description,
        durationMinutes: Number(editFormData.durationMinutes),
        totalMarks: Number(editFormData.totalMarks),
        passingMarks: Number(editFormData.passingMarks),
        batchId: editFormData.batchId ? Number(editFormData.batchId) : null
      });
      if (res.data.responseCode === 200) {
        setIsEditModalOpen(false);
        fetchTests();
        alert("Test Updated!");
      } else {
        alert(res.data.responseMessage || "Failed to update test");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to update test");
    }
  };

  const handleDeleteTest = async (id: number) => {
    if (!confirm("Are you sure you want to delete this mock test?")) return;
    try {
      const res = await api.delete(`/test/${id}`);
      if (res.data.responseCode === 200) {
        fetchTests();
        alert("Test Deleted!");
      } else {
        alert(res.data.responseMessage || "Failed to delete test");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to delete test");
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTestId) return;
    try {
      const res = await api.post(endpoints.mockTest.addQuestions(selectedTestId), [
        {
          questionText: questionData.questionText,
          optionA: questionData.optionA,
          optionB: questionData.optionB,
          optionC: questionData.optionC,
          optionD: questionData.optionD,
          correctOption: questionData.correctOption,
          marks: Number(questionData.marks)
        }
      ]);
      if (res.data.responseCode === 200) {
        setIsQuestionModalOpen(false);
        alert("Question Added!");
        setQuestionData({
          questionText: "", optionA: "", optionB: "", optionC: "", optionD: "", correctOption: "A", marks: "1"
        });
      } else {
        alert(res.data.responseMessage || "Failed to add question");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to add question");
    }
  };

  const handleEditQuestionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.put(endpoints.mockTest.updateQuestion(editQuestionData.id), {
        questionText: editQuestionData.questionText,
        optionA: editQuestionData.optionA,
        optionB: editQuestionData.optionB,
        optionC: editQuestionData.optionC,
        optionD: editQuestionData.optionD,
        correctOption: editQuestionData.correctOption,
        marks: Number(editQuestionData.marks)
      });
      if (res.data.responseCode === 200) {
        setIsEditQuestionModalOpen(false);
        if (selectedTestId) fetchTestQuestions(selectedTestId);
        alert("Question Updated!");
      } else {
        alert(res.data.responseMessage || "Failed to update question");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to update question");
    }
  };

  const handleDeleteQuestion = async (id: number) => {
    if (!confirm("Are you sure you want to delete this question?")) return;
    try {
      const res = await api.delete(endpoints.mockTest.deleteQuestion(id));
      if (res.data.responseCode === 200) {
        if (selectedTestId) fetchTestQuestions(selectedTestId);
        alert("Question Deleted!");
      } else {
        alert(res.data.responseMessage || "Failed to delete question");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to delete question");
    }
  };

  const fetchTestQuestions = async (testId: number) => {
    try {
      const res = await api.get(endpoints.mockTest.getQuestions(testId));
      if (res.data.responseCode === 200) {
        setViewQuestionsData(res.data.responseData || []);
        setIsViewQuestionsModalOpen(true);
      } else {
        alert(res.data.responseMessage || "Failed to fetch questions");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to fetch questions");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
            Mock Tests
          </h1>
          <p className="text-gray-500 mt-2">Create and manage online tests.</p>
        </div>
        <button onClick={() => { setSelectedClass(""); setIsModalOpen(true); }} className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-light">
          <Plus size={20} /> Create Test
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tests.map(t => (
          <div key={t.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group">
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { 
                const course = courses.find(c => c.id === t.courseId);
                setSelectedClass(course?.className || "");
                if (t.courseId) {
                  api.get(endpoints.batches.byCourse(t.courseId.toString())).then(res => setBatches(res.data.responseData || []));
                }
                setEditFormData({ 
                  id: t.id, courseId: t.courseId.toString(), title: t.title, description: t.description || "", 
                  durationMinutes: t.durationMinutes.toString(), totalMarks: t.totalMarks.toString(), passingMarks: (t.passingMarks || 40).toString(),
                  batchId: t.batchId ? t.batchId.toString() : ""
                }); 
                setIsEditModalOpen(true); 
              }} className="p-2 text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-lg">
                <Edit size={16} />
              </button>
              <button onClick={() => handleDeleteTest(t.id)} className="p-2 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg">
                <Trash2 size={16} />
              </button>
            </div>
            <h3 className="font-bold text-xl mb-1 pr-16">{t.title}</h3>
            <p className="text-sm text-gray-500 mb-4">
              {t.courseClassName ? `[${t.courseClassName}] ` : ""}{t.courseTitle}
              {t.batchName && <span className="ml-2 bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold">{t.batchName}</span>}
            </p>
            <div className="flex gap-4 text-sm text-gray-600 mb-6 font-semibold">
              <span className="flex items-center gap-1"><Clock size={16}/> {t.durationMinutes} mins</span>
              <span className="flex items-center gap-1"><CheckCircle size={16}/> {t.totalMarks} Marks</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => { setSelectedTestId(t.id); fetchTestQuestions(t.id); }}
                className="flex-1 bg-gray-50 border border-gray-200 text-gray-700 py-2 rounded-xl font-bold hover:bg-gray-100 transition-colors"
              >
                View
              </button>
              <button 
                onClick={() => { setSelectedTestId(t.id); setIsResultsModalOpen(true); }}
                className="flex-1 bg-green-50 border border-green-200 text-green-700 py-2 rounded-xl font-bold hover:bg-green-100 transition-colors"
              >
                Results
              </button>
              <button 
                onClick={() => { setSelectedTestId(t.id); setIsQuestionModalOpen(true); }}
                className="flex-1 bg-blue-50 text-primary py-2 rounded-xl font-bold hover:bg-blue-100 transition-colors"
              >
                + Question
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE TEST MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Create Test</h2>
            <form onSubmit={handleCreateTest} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Select Class (Optional)</label>
                <select value={selectedClass} onChange={e => {
                  setSelectedClass(e.target.value);
                  setFormData({...formData, courseId: ""});
                }} className="w-full border p-2 rounded-lg outline-none mb-4">
                  <option value="">-- All Classes --</option>
                  {uniqueClasses.map(cls => <option key={cls as string} value={cls as string}>{cls as string}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Course</label>
                <select required value={formData.courseId} onChange={e => {
                  const cid = e.target.value;
                  setFormData({...formData, courseId: cid, batchId: ""});
                  const course = courses.find(c => c.id.toString() === cid);
                  if (course?.className) setSelectedClass(course.className);
                  if (cid) {
                    api.get(endpoints.batches.byCourse(cid)).then(res => setBatches(res.data.responseData || []));
                  } else {
                    setBatches([]);
                  }
                }} className="w-full border p-2 rounded-lg outline-none">
                  <option value="">Select Course</option>
                  {courses.filter(c => !selectedClass || c.className === selectedClass).map(c => <option key={c.id} value={c.id}>{c.className ? `[${c.className}] ` : ""}{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Batch (Optional)</label>
                <select value={formData.batchId} onChange={e => setFormData({...formData, batchId: e.target.value})} className="w-full border p-2 rounded-lg outline-none" disabled={!formData.courseId}>
                  <option value="">-- All Batches --</option>
                  {batches.map(b => <option key={b.id} value={b.id}>{b.batchName}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Duration (Mins)</label>
                  <input required type="number" value={formData.durationMinutes} onChange={e => setFormData({...formData, durationMinutes: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Total Marks</label>
                  <input required type="number" value={formData.totalMarks} onChange={e => setFormData({...formData, totalMarks: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Passing Marks</label>
                  <input required type="number" value={formData.passingMarks} onChange={e => setFormData({...formData, passingMarks: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-xl font-bold">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT TEST MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Edit Test</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Select Class (Optional)</label>
                <select value={selectedClass} onChange={e => {
                  setSelectedClass(e.target.value);
                  setEditFormData({...editFormData, courseId: ""});
                }} className="w-full border p-2 rounded-lg outline-none mb-4">
                  <option value="">-- All Classes --</option>
                  {uniqueClasses.map(cls => <option key={cls as string} value={cls as string}>{cls as string}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Course</label>
                <select required value={editFormData.courseId} onChange={e => {
                  const cid = e.target.value;
                  setEditFormData({...editFormData, courseId: cid, batchId: ""});
                  const course = courses.find(c => c.id.toString() === cid);
                  if (course?.className) setSelectedClass(course.className);
                  if (cid) {
                    api.get(endpoints.batches.byCourse(cid)).then(res => setBatches(res.data.responseData || []));
                  } else {
                    setBatches([]);
                  }
                }} className="w-full border p-2 rounded-lg outline-none">
                  <option value="">Select Course</option>
                  {courses.filter(c => !selectedClass || c.className === selectedClass).map(c => <option key={c.id} value={c.id}>{c.className ? `[${c.className}] ` : ""}{c.title}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Batch (Optional)</label>
                <select value={editFormData.batchId} onChange={e => setEditFormData({...editFormData, batchId: e.target.value})} className="w-full border p-2 rounded-lg outline-none" disabled={!editFormData.courseId}>
                  <option value="">-- All Batches --</option>
                  {batches.map(b => <option key={b.id} value={b.id}>{b.batchName}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Title</label>
                <input required type="text" value={editFormData.title} onChange={e => setEditFormData({...editFormData, title: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Duration (Mins)</label>
                  <input required type="number" value={editFormData.durationMinutes} onChange={e => setEditFormData({...editFormData, durationMinutes: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Total Marks</label>
                  <input required type="number" value={editFormData.totalMarks} onChange={e => setEditFormData({...editFormData, totalMarks: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Passing Marks</label>
                  <input required type="number" value={editFormData.passingMarks} onChange={e => setEditFormData({...editFormData, passingMarks: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-xl font-bold">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD QUESTION MODAL */}
      {isQuestionModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl my-8">
            <h2 className="text-2xl font-bold mb-4">Add Question</h2>
            <form onSubmit={handleAddQuestion} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Question Text</label>
                <textarea required value={questionData.questionText} onChange={e => setQuestionData({...questionData, questionText: e.target.value})} className="w-full border p-2 rounded-lg outline-none h-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Option A</label>
                  <input required type="text" value={questionData.optionA} onChange={e => setQuestionData({...questionData, optionA: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Option B</label>
                  <input required type="text" value={questionData.optionB} onChange={e => setQuestionData({...questionData, optionB: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Option C</label>
                  <input required type="text" value={questionData.optionC} onChange={e => setQuestionData({...questionData, optionC: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Option D</label>
                  <input required type="text" value={questionData.optionD} onChange={e => setQuestionData({...questionData, optionD: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Correct Option</label>
                  <select value={questionData.correctOption} onChange={e => setQuestionData({...questionData, correctOption: e.target.value})} className="w-full border p-2 rounded-lg outline-none">
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Marks</label>
                  <input required type="number" value={questionData.marks} onChange={e => setQuestionData({...questionData, marks: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsQuestionModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-xl font-bold">Save Question</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW QUESTIONS MODAL */}
      {isViewQuestionsModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 w-full max-w-3xl my-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Questions ({viewQuestionsData.length})</h2>
              <button onClick={() => setIsViewQuestionsModalOpen(false)} className="text-gray-500 hover:text-red-500 font-bold">Close</button>
            </div>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {viewQuestionsData.map((q, idx) => (
                <div key={q.id} className="p-4 border rounded-xl bg-gray-50 relative group">
                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className="bg-primary text-white text-xs px-2 py-1 rounded font-bold h-fit">{q.marks} Marks</span>
                    <button onClick={() => { 
                      setEditQuestionData({ 
                        id: q.id, questionText: q.questionText, optionA: q.optionA, optionB: q.optionB, 
                        optionC: q.optionC, optionD: q.optionD, correctOption: q.correctOption, marks: q.marks.toString() 
                      }); 
                      setIsEditQuestionModalOpen(true); 
                    }} className="p-1 text-blue-500 bg-blue-50 hover:bg-blue-100 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDeleteQuestion(q.id)} className="p-1 text-red-500 bg-red-50 hover:bg-red-100 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="font-bold mb-3 pr-24">{idx + 1}. {q.questionText}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                    <div className={`p-2 rounded border ${q.correctOption === 'A' ? 'bg-green-100 border-green-300 font-semibold' : 'bg-white'}`}>A. {q.optionA}</div>
                    <div className={`p-2 rounded border ${q.correctOption === 'B' ? 'bg-green-100 border-green-300 font-semibold' : 'bg-white'}`}>B. {q.optionB}</div>
                    <div className={`p-2 rounded border ${q.correctOption === 'C' ? 'bg-green-100 border-green-300 font-semibold' : 'bg-white'}`}>C. {q.optionC}</div>
                    <div className={`p-2 rounded border ${q.correctOption === 'D' ? 'bg-green-100 border-green-300 font-semibold' : 'bg-white'}`}>D. {q.optionD}</div>
                  </div>
                </div>
              ))}
              {viewQuestionsData.length === 0 && (
                <p className="text-center text-gray-500 py-8">No questions added to this test yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RESULTS MODAL */}
      {isResultsModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 w-full max-w-4xl my-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Test Results</h2>
              <button onClick={() => setIsResultsModalOpen(false)} className="text-gray-500 hover:text-red-500 font-bold">Close</button>
            </div>
            <div className="overflow-x-auto rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100">
              <table className="w-full min-w-[800px] text-sm text-left border-collapse whitespace-nowrap">
                <thead className="bg-primary text-white uppercase text-xs tracking-wider">
                  <tr>
                    <th className="px-6 py-4 font-bold rounded-tl-2xl">Student Name</th>
                    <th className="px-6 py-4 font-bold">Email</th>
                    <th className="px-6 py-4 font-bold">Score / Total</th>
                    <th className="px-6 py-4 font-bold">Passing Marks</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                    <th className="px-6 py-4 font-bold rounded-tr-2xl">Cheating Attempt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {allAttempts.filter(a => a.mockTestId === selectedTestId).map(a => {
                    const test = tests.find(t => t.id === a.mockTestId);
                    const actualPassingMarks = test?.passingMarks || 40;
                    const isPassed = Number(a.score) >= Number(actualPassingMarks);
                    
                    return (
                    <tr key={a.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-gray-800">{a.studentName}</td>
                      <td className="px-6 py-4 text-gray-500 font-medium">{a.studentEmail}</td>
                      <td className="px-6 py-4">
                        <span className="font-black text-gray-800">{a.score}</span>
                        <span className="text-gray-400 font-medium"> / {test?.totalMarks || a.totalMarks}</span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-bold">{actualPassingMarks}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${isPassed ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                          {isPassed ? 'Passed' : 'Failed'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {a.cheatingAttempts > 0 ? (
                          <span className="inline-flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border border-red-100">
                            Cheating Detected ({a.cheatingAttempts})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-green-50 text-green-600 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border border-green-100">
                            No Cheating
                          </span>
                        )}
                      </td>
                    </tr>
                    );
                  })}
                  {allAttempts.filter(a => a.mockTestId === selectedTestId).length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-gray-500">No attempts yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* EDIT QUESTION MODAL */}
      {isEditQuestionModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl my-8">
            <h2 className="text-2xl font-bold mb-4">Edit Question</h2>
            <form onSubmit={handleEditQuestionSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Question Text</label>
                <textarea required value={editQuestionData.questionText} onChange={e => setEditQuestionData({...editQuestionData, questionText: e.target.value})} className="w-full border p-2 rounded-lg outline-none h-24" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Option A</label>
                  <input required type="text" value={editQuestionData.optionA} onChange={e => setEditQuestionData({...editQuestionData, optionA: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Option B</label>
                  <input required type="text" value={editQuestionData.optionB} onChange={e => setEditQuestionData({...editQuestionData, optionB: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Option C</label>
                  <input required type="text" value={editQuestionData.optionC} onChange={e => setEditQuestionData({...editQuestionData, optionC: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Option D</label>
                  <input required type="text" value={editQuestionData.optionD} onChange={e => setEditQuestionData({...editQuestionData, optionD: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Correct Option</label>
                  <select value={editQuestionData.correctOption} onChange={e => setEditQuestionData({...editQuestionData, correctOption: e.target.value})} className="w-full border p-2 rounded-lg outline-none">
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Marks</label>
                  <input required type="number" value={editQuestionData.marks} onChange={e => setEditQuestionData({...editQuestionData, marks: e.target.value})} className="w-full border p-2 rounded-lg outline-none" />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsEditQuestionModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-xl font-bold">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
