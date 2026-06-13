"use client";
import { useEffect, useState } from "react";
import api, { endpoints } from "@/lib/api";
import { Testimonial } from "@/types";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Star, User, Upload, X } from "lucide-react";

const emptyForm = { 
  studentName: "", 
  classYear: "", 
  physicsScore: "", 
  mathScore: "", 
  totalScore: "", 
  chemistryScore: "",
  biologyScore: "",
  englishScore: "",
  hindiScore: "",
  scienceScore: "",
  socialSciScore: "",
  sanskritScore: "",
  customScoresJson: "",
  content: "", 
  rating: 5, 
  displayOrder: 0, 
  isFeatured: true, 
  photo: null as File | null 
};

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"toppers" | "feedback">("toppers");

  const [class10Marks, setClass10Marks] = useState({ math: "", science: "", socialSci: "", english: "", hindi: "", sanskrit: "" });
  const [class12Marks, setClass12Marks] = useState({ physics: "", chemistry: "", math: "", biology: "", english: "" });
  const [customClass, setCustomClass] = useState("");
  const [selectedClassType, setSelectedClassType] = useState("");
  const [genericMarks, setGenericMarks] = useState({ sub1: "", sub2: "", sub3: "", sub4: "", sub5: "" });

  const parseScore = (scoreStr: string) => {
    if (!scoreStr) return "";
    const match = scoreStr.match(/\d+/);
    return match ? match[0] : scoreStr;
  };

  useEffect(() => {
    const selectedClass = form.classYear.split(',')[0];
    const isSchoolClass = ["Class 8th", "Class 9th", "Class 10th"].includes(selectedClass);
    const isCollegeClass = ["Class 11th", "Class 12th", "JEE/NEET"].includes(selectedClass);

    if (isSchoolClass) {
      const marks = [
        class10Marks.math,
        class10Marks.science,
        class10Marks.socialSci,
        class10Marks.english,
        class10Marks.hindi,
        class10Marks.sanskrit
      ].map(v => parseFloat(v)).filter(v => !isNaN(v));

      const count = [
        class10Marks.math,
        class10Marks.science,
        class10Marks.socialSci,
        class10Marks.english,
        class10Marks.hindi,
        class10Marks.sanskrit
      ].filter(v => v !== "").length;

      if (marks.length > 0) {
        const sum = marks.reduce((a, b) => a + b, 0);
        const totalPossible = count * 100;
        const percentage = ((sum / totalPossible) * 100).toFixed(1);
        setForm(f => ({
          ...f,
          totalScore: `${sum}/${totalPossible} (${percentage}%)`,
          mathScore: class10Marks.math ? `${class10Marks.math}/100` : "",
          scienceScore: class10Marks.science ? `${class10Marks.science}/100` : "",
          socialSciScore: class10Marks.socialSci ? `${class10Marks.socialSci}/100` : "",
          englishScore: class10Marks.english ? `${class10Marks.english}/100` : "",
          hindiScore: class10Marks.hindi ? `${class10Marks.hindi}/100` : "",
          sanskritScore: class10Marks.sanskrit ? `${class10Marks.sanskrit}/100` : "",
          
          physicsScore: "",
          chemistryScore: "",
          biologyScore: "",
          customScoresJson: ""
        }));
      } else {
        setForm(f => ({ 
          ...f, 
          totalScore: "", mathScore: "", scienceScore: "", socialSciScore: "", 
          englishScore: "", hindiScore: "", sanskritScore: "",
          physicsScore: "", chemistryScore: "", biologyScore: "", customScoresJson: "" 
        }));
      }
    } else if (isCollegeClass) {
      const marks = [
        class12Marks.physics,
        class12Marks.chemistry,
        class12Marks.math,
        class12Marks.biology,
        class12Marks.english
      ].map(v => parseFloat(v)).filter(v => !isNaN(v));

      const count = [
        class12Marks.physics,
        class12Marks.chemistry,
        class12Marks.math,
        class12Marks.biology,
        class12Marks.english
      ].filter(v => v !== "").length;

      if (marks.length > 0) {
        const sum = marks.reduce((a, b) => a + b, 0);
        const totalPossible = count * 100;
        const percentage = ((sum / totalPossible) * 100).toFixed(1);
        setForm(f => ({
          ...f,
          totalScore: `${sum}/${totalPossible} (${percentage}%)`,
          physicsScore: class12Marks.physics ? `${class12Marks.physics}/100` : "",
          chemistryScore: class12Marks.chemistry ? `${class12Marks.chemistry}/100` : "",
          mathScore: class12Marks.math ? `${class12Marks.math}/100` : "",
          biologyScore: class12Marks.biology ? `${class12Marks.biology}/100` : "",
          englishScore: class12Marks.english ? `${class12Marks.english}/100` : "",
          
          scienceScore: "",
          socialSciScore: "",
          hindiScore: "",
          sanskritScore: "",
          customScoresJson: ""
        }));
      } else {
        setForm(f => ({ 
          ...f, 
          totalScore: "", physicsScore: "", chemistryScore: "", mathScore: "", 
          biologyScore: "", englishScore: "",
          scienceScore: "", socialSciScore: "", hindiScore: "", sanskritScore: "", customScoresJson: "" 
        }));
      }
    } else if (selectedClass) {
      const marks = [
        genericMarks.sub1,
        genericMarks.sub2,
        genericMarks.sub3,
        genericMarks.sub4,
        genericMarks.sub5
      ].map(v => parseFloat(v)).filter(v => !isNaN(v));

      const count = [
        genericMarks.sub1,
        genericMarks.sub2,
        genericMarks.sub3,
        genericMarks.sub4,
        genericMarks.sub5
      ].filter(v => v !== "").length;

      if (marks.length > 0) {
        const sum = marks.reduce((a, b) => a + b, 0);
        const totalPossible = count * 100;
        const percentage = ((sum / totalPossible) * 100).toFixed(1);
        
        const customObj = {
          "Subject 1": genericMarks.sub1,
          "Subject 2": genericMarks.sub2,
          "Subject 3": genericMarks.sub3,
          "Subject 4": genericMarks.sub4,
          "Subject 5": genericMarks.sub5,
        };

        setForm(f => ({
          ...f,
          totalScore: `${sum}/${totalPossible} (${percentage}%)`,
          customScoresJson: JSON.stringify(customObj),
          
          physicsScore: "",
          mathScore: "",
          chemistryScore: "",
          biologyScore: "",
          englishScore: "",
          hindiScore: "",
          scienceScore: "",
          socialSciScore: "",
          sanskritScore: ""
        }));
      } else {
        setForm(f => ({ 
          ...f, 
          totalScore: "", customScoresJson: "",
          physicsScore: "", mathScore: "", chemistryScore: "", biologyScore: "", 
          englishScore: "", hindiScore: "", scienceScore: "", socialSciScore: "", sanskritScore: "" 
        }));
      }
    }
  }, [class10Marks, class12Marks, genericMarks, form.classYear.split(',')[0]]);

  const fetchTestimonials = async () => {
    try {
      const res = await api.get(endpoints.testimonials.list);
      setTestimonials(res.data.responseData ?? []);
    } catch { toast.error("Failed to load."); }
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm({ ...form, photo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      if (form.studentName) formData.append("studentName", form.studentName);
      if (form.classYear) formData.append("classYear", form.classYear);
      if (form.physicsScore) formData.append("physicsScore", form.physicsScore);
      if (form.mathScore) formData.append("mathScore", form.mathScore);
      if (form.totalScore) formData.append("totalScore", form.totalScore);
      if (form.chemistryScore) formData.append("chemistryScore", form.chemistryScore);
      if (form.biologyScore) formData.append("biologyScore", form.biologyScore);
      if (form.englishScore) formData.append("englishScore", form.englishScore);
      if (form.hindiScore) formData.append("hindiScore", form.hindiScore);
      if (form.scienceScore) formData.append("scienceScore", form.scienceScore);
      if (form.socialSciScore) formData.append("socialSciScore", form.socialSciScore);
      if (form.sanskritScore) formData.append("sanskritScore", form.sanskritScore);
      if (form.customScoresJson) formData.append("customScoresJson", form.customScoresJson);
      
      if (activeTab === "toppers") {
        formData.append("content", "TOPPER_RECORD");
      } else {
        if (form.content) formData.append("content", form.content);
      }
      
      formData.append("rating", (form.rating || 5).toString());
      formData.append("displayOrder", (form.displayOrder || 0).toString());
      formData.append("isFeatured", (form.isFeatured || false).toString());
      
      if (form.photo) {
        formData.append("photo", form.photo);
      }

      const config = { headers: { "Content-Type": "multipart/form-data" } };

      if (editId) {
        await api.put(endpoints.testimonials.update(editId), formData, config);
        toast.success("Updated!");
      } else {
        await api.post(endpoints.testimonials.create, formData, config);
        toast.success("Created!");
      }
      setShowForm(false); setEditId(null); setForm(emptyForm); setPreview(null);
      setClass10Marks({ math: "", science: "", socialSci: "", english: "", hindi: "", sanskrit: "" });
      setClass12Marks({ physics: "", chemistry: "", math: "", biology: "", english: "" });
      setCustomClass("");
      setSelectedClassType("");
      setGenericMarks({ sub1: "", sub2: "", sub3: "", sub4: "", sub5: "" });
      fetchTestimonials();
    } catch { toast.error("Failed. Please ensure all fields are correct."); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete?")) return;
    try {
      await api.delete(endpoints.testimonials.delete(id));
      toast.success("Deleted.");
      fetchTestimonials();
    } catch { toast.error("Failed."); }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">
          Manage {activeTab === "toppers" ? "Toppers" : "Feedback"}
        </h1>
        <div className="flex gap-2">
          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => { setActiveTab("toppers"); setShowForm(false); }}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "toppers" ? "bg-white shadow-sm text-primary" : "text-gray-500 hover:text-gray-700"}`}
            >
              Toppers
            </button>
            <button 
              onClick={() => { setActiveTab("feedback"); setShowForm(false); }}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "feedback" ? "bg-white shadow-sm text-primary" : "text-gray-500 hover:text-gray-700"}`}
            >
              Feedback
            </button>
          </div>
          <button onClick={() => { 
            setShowForm(true); 
            setEditId(null); 
          setForm(emptyForm); 
          setPreview(null); 
          setClass10Marks({ math: "", science: "", socialSci: "", english: "", hindi: "", sanskrit: "" });
          setClass12Marks({ physics: "", chemistry: "", math: "", biology: "", english: "" });
          setCustomClass("");
          setSelectedClassType("");
          setGenericMarks({ sub1: "", sub2: "", sub3: "", sub4: "", sub5: "" });
        }} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add New Student Record
        </button>
      </div>
      </div>

      {showForm ? (
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-8 bg-primary rounded-full" />
            <h2 className="text-xl font-bold text-gray-800">{editId ? "Edit" : "Add New"} Student Result</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Student Name *</label>
                <input required value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" placeholder="e.g. Rahul Kumar" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Class *</label>
                <select 
                  required 
                  value={selectedClassType} 
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedClassType(val);
                    if (val !== "Other") {
                      setForm(f => ({ ...f, classYear: `${val}${f.classYear.includes(',') ? ',' + f.classYear.split(',')[1] : ''}` }));
                    } else {
                      setForm(f => ({ ...f, classYear: `${customClass}${f.classYear.includes(',') ? ',' + f.classYear.split(',')[1] : ''}` }));
                    }
                  }}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm bg-white"
                >
                  <option value="">-- Select Class --</option>
                  <option value="Class 8th">Class 8th</option>
                  <option value="Class 9th">Class 9th</option>
                  <option value="Class 10th">Class 10th</option>
                  <option value="Class 11th">Class 11th</option>
                  <option value="Class 12th">Class 12th</option>
                  <option value="JEE/NEET">JEE/NEET</option>
                  <option value="Other">Other (Type Custom Class)</option>
                </select>
              </div>
              {selectedClassType === "Other" && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Specify Custom Class *</label>
                  <input 
                    required 
                    value={customClass} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomClass(val);
                      setForm(f => ({ ...f, classYear: `${val}${f.classYear.includes(',') ? ',' + f.classYear.split(',')[1] : ''}` }));
                    }} 
                    placeholder="e.g. B.Sc. Physics" 
                    className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Year</label>
                <input 
                  value={form.classYear.includes(',') ? form.classYear.split(',')[1].trim() : ""} 
                  onChange={(e) => setForm({ ...form, classYear: `${form.classYear.split(',')[0]}, ${e.target.value}` })} 
                  placeholder="e.g. 2025" 
                  className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" 
                />
              </div>
            </div>

            {activeTab === "toppers" && (
              <>
            {/* School Class Subject Scores (8th, 9th, 10th) */}
            {["Class 8th", "Class 9th", "Class 10th"].includes(form.classYear.split(',')[0]) && (
              <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Subject Scores ({form.classYear.split(',')[0]})</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Mathematics</label>
                    <input type="number" value={class10Marks.math} onChange={(e) => setClass10Marks({ ...class10Marks, math: e.target.value })} placeholder="e.g. 95" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Science</label>
                    <input type="number" value={class10Marks.science} onChange={(e) => setClass10Marks({ ...class10Marks, science: e.target.value })} placeholder="e.g. 92" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Social Science</label>
                    <input type="number" value={class10Marks.socialSci} onChange={(e) => setClass10Marks({ ...class10Marks, socialSci: e.target.value })} placeholder="e.g. 88" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">English</label>
                    <input type="number" value={class10Marks.english} onChange={(e) => setClass10Marks({ ...class10Marks, english: e.target.value })} placeholder="e.g. 85" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Hindi</label>
                    <input type="number" value={class10Marks.hindi} onChange={(e) => setClass10Marks({ ...class10Marks, hindi: e.target.value })} placeholder="e.g. 90" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Sanskrit/Other</label>
                    <input type="number" value={class10Marks.sanskrit} onChange={(e) => setClass10Marks({ ...class10Marks, sanskrit: e.target.value })} placeholder="e.g. 94" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                </div>
              </div>
            )}

            {/* College Class Subject Scores (11th, 12th, JEE/NEET) */}
            {["Class 11th", "Class 12th", "JEE/NEET"].includes(form.classYear.split(',')[0]) && (
              <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Subject Scores ({form.classYear.split(',')[0]})</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Physics</label>
                    <input type="number" value={class12Marks.physics} onChange={(e) => setClass12Marks({ ...class12Marks, physics: e.target.value })} placeholder="e.g. 95" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Chemistry</label>
                    <input type="number" value={class12Marks.chemistry} onChange={(e) => setClass12Marks({ ...class12Marks, chemistry: e.target.value })} placeholder="e.g. 92" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Mathematics</label>
                    <input type="number" value={class12Marks.math} onChange={(e) => setClass12Marks({ ...class12Marks, math: e.target.value })} placeholder="e.g. 98" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Biology</label>
                    <input type="number" value={class12Marks.biology} onChange={(e) => setClass12Marks({ ...class12Marks, biology: e.target.value })} placeholder="e.g. 90" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">English</label>
                    <input type="number" value={class12Marks.english} onChange={(e) => setClass12Marks({ ...class12Marks, english: e.target.value })} placeholder="e.g. 88" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                </div>
              </div>
            )}

            {/* Custom Class Subject Scores */}
            {selectedClassType === "Other" && (
              <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 space-y-4">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Subject Scores ({customClass || "Custom Class"})</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Subject 1 Marks</label>
                    <input type="number" value={genericMarks.sub1} onChange={(e) => setGenericMarks({ ...genericMarks, sub1: e.target.value })} placeholder="e.g. 95" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Subject 2 Marks</label>
                    <input type="number" value={genericMarks.sub2} onChange={(e) => setGenericMarks({ ...genericMarks, sub2: e.target.value })} placeholder="e.g. 92" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Subject 3 Marks</label>
                    <input type="number" value={genericMarks.sub3} onChange={(e) => setGenericMarks({ ...genericMarks, sub3: e.target.value })} placeholder="e.g. 88" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Subject 4 Marks</label>
                    <input type="number" value={genericMarks.sub4} onChange={(e) => setGenericMarks({ ...genericMarks, sub4: e.target.value })} placeholder="e.g. 85" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Subject 5 Marks</label>
                    <input type="number" value={genericMarks.sub5} onChange={(e) => setGenericMarks({ ...genericMarks, sub5: e.target.value })} placeholder="e.g. 90" className="w-full border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm" />
                  </div>
                </div>
              </div>
            )}

            {!form.classYear.split(',')[0] && (
              <div className="bg-amber-50/50 rounded-2xl p-6 border border-amber-100 text-center">
                <p className="text-sm font-semibold text-amber-700">Please select a Class first to enter subject scores.</p>
              </div>
            )}

            {/* Total score box */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Calculated Total Score & Percentage</label>
                <input 
                  readOnly 
                  value={form.totalScore} 
                  placeholder="Will auto-calculate as you enter marks above..." 
                  className="w-full border-gray-200 rounded-xl px-4 py-3.5 text-sm bg-gray-50 font-black text-primary focus:outline-none cursor-not-allowed shadow-inner border border-primary/10" 
                />
              </div>
            </div>
            </>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Student Photo</label>
                <div className="flex items-center gap-4">
                  <div className="relative group">
                    <div className="w-24 h-24 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
                      {preview ? (
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <Upload className="text-gray-300" size={24} />
                      )}
                    </div>
                    {preview && (
                      <button type="button" onClick={() => { setPreview(null); setForm({ ...form, photo: null }); }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <X size={12} />
                      </button>
                    )}
                  </div>
                  <div className="flex-1">
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="photo-upload" />
                    <label htmlFor="photo-upload" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 cursor-pointer transition-all">
                      <Upload size={16} /> Choose Photo
                    </label>
                    <p className="text-[10px] text-gray-400 mt-2 font-medium">Recommended: Square image, max 2MB</p>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: +e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm" />
              </div>
            </div>

            {activeTab === "feedback" && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message / Feedback *</label>
                  <textarea required rows={3} value={form.content === "TOPPER_RECORD" ? "" : form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm resize-none" placeholder="Student's feedback..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rating (Stars)</label>
                  <select value={form.rating} onChange={(e) => setForm({ ...form, rating: +e.target.value })} className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm bg-white">
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>
                </div>
              </>
            )}

            {activeTab === "toppers" && (
            <div className="flex items-center gap-3 bg-gray-50 px-4 py-3 rounded-xl border border-gray-100 w-fit">
              <input type="checkbox" id="featured" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary" />
              <label htmlFor="featured" className="text-sm font-semibold text-gray-700 cursor-pointer select-none">Show as Topper on Homepage Podium (Top 3)</label>
            </div>
            )}

            <div className="flex gap-4 pt-4 border-t border-gray-50">
              <button type="submit" className="btn-primary px-10 py-3.5 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Save Record</button>
              <button type="button" onClick={() => { 
                setShowForm(false); 
                setClass10Marks({ math: "", science: "", socialSci: "", english: "", hindi: "", sanskrit: "" });
                setClass12Marks({ physics: "", chemistry: "", math: "", biology: "", english: "" });
              }} className="px-8 py-3.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-primary text-white">
              <tr>
                {activeTab === "toppers" 
                  ? ["Student", "Class & Year", "Subject Scores", "Total", "Podium", "Actions"].map(h => (
                      <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                    ))
                  : ["Student", "Class & Year", "Feedback", "Rating", "Actions"].map(h => (
                      <th key={h} className="px-6 py-5 text-left font-bold uppercase tracking-wider text-[10px]">{h}</th>
                    ))
                }
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {testimonials.filter(t => activeTab === "toppers" ? t.content === "TOPPER_RECORD" : t.content !== "TOPPER_RECORD").map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center overflow-hidden border border-primary/10">
                        {t.imageUrl ? (
                          <img src={`${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${t.imageUrl}`} alt={t.studentName} className="w-full h-full object-cover" />
                        ) : (
                          <User size={20} className="text-primary/20" />
                        )}
                      </div>
                      <p className="font-bold text-gray-800">{t.studentName}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{t.classYear}</td>
                  {activeTab === "toppers" ? (
                    <>
                      <td className="px-6 py-4 text-gray-500 max-w-[320px] truncate">
                        {(() => {
                          const selectedClass = t.classYear?.split(',')[0] || "";
                          const isSchoolClass = ["Class 8th", "Class 9th", "Class 10th"].includes(selectedClass);
                          const isCollegeClass = ["Class 11th", "Class 12th", "JEE/NEET"].includes(selectedClass);
                          
                          const cleanMark = (val?: string) => {
                            if (!val) return "";
                            return val.split('/')[0];
                          };

                          if (isSchoolClass) {
                            const parts = [];
                            if (t.mathScore) parts.push(`Math: ${cleanMark(t.mathScore)}`);
                            if (t.scienceScore) parts.push(`Sci: ${cleanMark(t.scienceScore)}`);
                            if (t.socialSciScore) parts.push(`S.Sci: ${cleanMark(t.socialSciScore)}`);
                            if (t.englishScore) parts.push(`Eng: ${cleanMark(t.englishScore)}`);
                            if (t.hindiScore) parts.push(`Hin: ${cleanMark(t.hindiScore)}`);
                            if (t.sanskritScore) parts.push(`Sans: ${cleanMark(t.sanskritScore)}`);
                            return parts.join(", ") || "-";
                          } else if (isCollegeClass) {
                            const parts = [];
                            if (t.physicsScore) parts.push(`Phy: ${cleanMark(t.physicsScore)}`);
                            if (t.chemistryScore) parts.push(`Chem: ${cleanMark(t.chemistryScore)}`);
                            if (t.mathScore) parts.push(`Math: ${cleanMark(t.mathScore)}`);
                            if (t.biologyScore) parts.push(`Bio: ${cleanMark(t.biologyScore)}`);
                            if (t.englishScore) parts.push(`Eng: ${cleanMark(t.englishScore)}`);
                            return parts.join(", ") || "-";
                          } else {
                            if (t.customScoresJson) {
                              try {
                                const parsed = JSON.parse(t.customScoresJson);
                                return Object.entries(parsed)
                                  .filter(([_, v]) => v)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(", ") || "-";
                              } catch {
                                return "-";
                              }
                            }
                            const parts = [];
                            if (t.physicsScore) parts.push(`Sub1: ${cleanMark(t.physicsScore)}`);
                            if (t.mathScore) parts.push(`Sub2: ${cleanMark(t.mathScore)}`);
                            return parts.join(", ") || "-";
                          }
                        })()}
                      </td>
                      <td className="px-6 py-4 font-black text-primary">{t.totalScore || "-"}</td>
                      <td className="px-6 py-4">
                        {t.isFeatured ? (
                          <span className="bg-green-50 text-green-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-green-100">Yes</span>
                        ) : (
                          <span className="text-gray-300 text-[10px]">-</span>
                        )}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-6 py-4 text-gray-500 max-w-[320px] truncate" title={t.content}>
                        {t.content}
                      </td>
                      <td className="px-6 py-4 text-gold font-bold">
                        {t.rating} ★
                      </td>
                    </>
                  )}
                  <td className="px-6 py-4">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      <button 
                        onClick={() => { 
                          const selectedClass = t.classYear?.split(',')[0] || "";
                          setForm({ 
                            studentName: t.studentName, 
                            classYear: t.classYear || "", 
                            physicsScore: t.physicsScore || "", 
                            mathScore: t.mathScore || "", 
                            totalScore: t.totalScore || "", 
                            chemistryScore: t.chemistryScore || "",
                            biologyScore: t.biologyScore || "",
                            englishScore: t.englishScore || "",
                            hindiScore: t.hindiScore || "",
                            scienceScore: t.scienceScore || "",
                            socialSciScore: t.socialSciScore || "",
                            sanskritScore: t.sanskritScore || "",
                            customScoresJson: t.customScoresJson || "",
                            content: t.content, 
                            rating: t.rating, 
                            displayOrder: t.displayOrder, 
                            isFeatured: t.isFeatured, 
                            photo: null 
                          }); 
                          setEditId(t.id); 
                          setShowForm(true); 
                          setPreview(t.imageUrl ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${t.imageUrl}` : null);

                          const standardClasses = ["Class 8th", "Class 9th", "Class 10th", "Class 11th", "Class 12th", "JEE/NEET"];
                          const isSchoolClass = ["Class 8th", "Class 9th", "Class 10th"].includes(selectedClass);
                          const isCollegeClass = ["Class 11th", "Class 12th", "JEE/NEET"].includes(selectedClass);

                          if (standardClasses.includes(selectedClass)) {
                            setSelectedClassType(selectedClass);
                            setCustomClass("");
                          } else {
                            setSelectedClassType("Other");
                            setCustomClass(selectedClass);
                          }

                          if (isSchoolClass) {
                            setClass10Marks({
                              math: parseScore(t.mathScore || ""),
                              science: parseScore(t.scienceScore || ""),
                              socialSci: parseScore(t.socialSciScore || ""),
                              english: parseScore(t.englishScore || ""),
                              hindi: parseScore(t.hindiScore || ""),
                              sanskrit: parseScore(t.sanskritScore || "")
                            });
                          } else if (isCollegeClass) {
                            setClass12Marks({
                              physics: parseScore(t.physicsScore || ""),
                              chemistry: parseScore(t.chemistryScore || ""),
                              math: parseScore(t.mathScore || ""),
                              biology: parseScore(t.biologyScore || ""),
                              english: parseScore(t.englishScore || "")
                            });
                          } else {
                            if (t.customScoresJson) {
                              try {
                                const parsed = JSON.parse(t.customScoresJson);
                                setGenericMarks({
                                  sub1: parsed["Subject 1"] || "",
                                  sub2: parsed["Subject 2"] || "",
                                  sub3: parsed["Subject 3"] || "",
                                  sub4: parsed["Subject 4"] || "",
                                  sub5: parsed["Subject 5"] || ""
                                });
                              } catch {
                                setGenericMarks({ sub1: "", sub2: "", sub3: "", sub4: "", sub5: "" });
                              }
                            } else {
                              setGenericMarks({
                                sub1: parseScore(t.physicsScore || ""),
                                sub2: parseScore(t.mathScore || ""),
                                sub3: "",
                                sub4: "",
                                sub5: ""
                              });
                            }
                          }
                        }} 
                        className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 border border-blue-100/50 shadow-sm"
                        title="Edit Record"
                      >
                        <Pencil size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(t.id)} 
                        className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 border border-red-100/50 shadow-sm"
                        title="Delete Record"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {testimonials.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <User size={24} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium">No student records found. Add your first topper!</p>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
