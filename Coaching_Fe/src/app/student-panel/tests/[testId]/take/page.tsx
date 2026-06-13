"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import api, { endpoints } from "@/lib/api";
import { useRouter, useParams } from "next/navigation";
import { Clock, AlertTriangle, ShieldAlert } from "lucide-react";

export default function TestEnginePage() {
  const router = useRouter();
  const params = useParams();
  const testId = Number(params.testId);

  const [testInfo, setTestInfo] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  // Anti-cheating lock
  const [isLocked, setIsLocked] = useState(false);
  const hasSubmittedRef = useRef(false);

  useEffect(() => {
    fetchTestDetails();
  }, [testId]);

  const fetchTestDetails = async () => {
    try {
      const res = await api.get(endpoints.mockTest.list);
      const test = (res.data.responseData || []).find((t: any) => t.id === testId);
      if (test) {
        setTestInfo(test);
        setTimeLeft(test.durationMinutes * 60);
      }
    } catch (e) {
      console.error(e);
      alert("Failed to load test details.");
      router.push("/student-panel/tests");
    }
  };

  const startTest = async () => {
    try {
      // Initialize test session
      await api.post(endpoints.mockTest.start(testId));
      
      // Fetch questions
      const qRes = await api.get(endpoints.mockTest.getQuestions(testId));
      setQuestions(qRes.data.responseData || []);
      setHasStarted(true);
      
      // Request Fullscreen
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => console.log(err));
      }

    } catch (e: any) {
      console.error(e);
      alert(e.response?.data?.message || "Failed to start test. Maybe you already attempted it?");
      router.push("/student-panel/tests");
    }
  };

  // Timer Logic
  useEffect(() => {
    if (!hasStarted || isLocked || hasSubmittedRef.current) return;
    if (timeLeft <= 0) {
      submitTest("Time is up!", true, 0);
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [hasStarted, timeLeft, isLocked]);

  const submitTest = useCallback(async (reason: string = "Test Submitted", isAutoSubmitted: boolean = false, cheatingAttempts: number = 0) => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    setIsSubmitting(true);
    setIsLocked(true);

    try {
      // Exit fullscreen if active
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }

      await api.post(endpoints.mockTest.submit, {
        mockTestId: testId,
        answers: answers,
        cheatingAttempts: cheatingAttempts,
        isAutoSubmitted: isAutoSubmitted
      });

      alert(`${reason}\nYour test has been successfully submitted!`);
      router.push("/student-panel/tests");
    } catch (e) {
      console.error(e);
      alert("Error submitting test. Please contact admin.");
      router.push("/student-panel/tests");
    }
  }, [answers, testId, router]);

  // ANTI-CHEATING STRICT MECHANISMS
  useEffect(() => {
    if (!hasStarted || isLocked || hasSubmittedRef.current) return;

    // 1. Tab Switch / Minimize detection
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        submitTest("Violation Detected: You left the test window. Test automatically submitted.", true, 1);
      }
    };

    // 2. Window Blur detection (opening another app or clicking outside)
    const handleBlur = () => {
      submitTest("Violation Detected: Test window lost focus. Test automatically submitted.", true, 1);
    };

    // 3. Prevent Context Menu (Right Click)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      submitTest("Violation Detected: Right click is disabled. Test automatically submitted.", true, 1);
    };

    // 4. Prevent Copy/Paste/Cut
    const handleCopyPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      submitTest("Violation Detected: Copy/Paste is disabled. Test automatically submitted.", true, 1);
    };

    // 5. Prevent Keyboard Shortcuts (F12, Ctrl+C, etc)
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12, F11, Ctrl+Shift+I, Ctrl+C, Ctrl+V
      if (
        e.key === 'F12' || 
        e.key === 'F11' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I') || 
        (e.ctrlKey && e.key === 'c') || 
        (e.ctrlKey && e.key === 'v') ||
        (e.altKey && e.key === 'Tab')
      ) {
        e.preventDefault();
        submitTest(`Violation Detected: Keyboard shortcut (${e.key}) used. Test automatically submitted.`, true, 1);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyPaste);
    document.addEventListener("cut", handleCopyPaste);
    document.addEventListener("paste", handleCopyPaste);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyPaste);
      document.removeEventListener("cut", handleCopyPaste);
      document.removeEventListener("paste", handleCopyPaste);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasStarted, isLocked, submitTest]);

  if (!testInfo) return <div className="min-h-screen bg-gray-50 flex items-center justify-center font-bold text-primary animate-pulse">Loading Test Engine...</div>;

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white max-w-2xl w-full p-8 rounded-3xl shadow-xl border border-gray-100 text-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert size={40} />
          </div>
          <h1 className="text-3xl font-black text-gray-900 mb-2">{testInfo.title}</h1>
          <p className="text-gray-500 font-medium mb-8">{testInfo.courseTitle}</p>

          <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-left mb-8">
            <h3 className="text-red-800 font-bold flex items-center gap-2 mb-3">
              <AlertTriangle size={20} /> STRICT ANTI-CHEATING WARNING
            </h3>
            <ul className="text-sm text-red-700 space-y-2 list-disc list-inside font-medium">
              <li>Do NOT switch tabs or minimize the browser.</li>
              <li>Do NOT click outside the test window.</li>
              <li>Do NOT attempt to open other applications.</li>
              <li>Do NOT press F12, F11, or use Keyboard Shortcuts.</li>
              <li>Right-click, Copy, and Paste are disabled.</li>
            </ul>
            <p className="mt-4 font-black text-red-600 text-sm">
              VIOLATING ANY RULE WILL RESULT IN INSTANT AUTO-SUBMISSION OF YOUR TEST WITHOUT ANY WARNING.
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <button onClick={() => router.push("/student-panel/tests")} className="px-8 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">
              Cancel
            </button>
            <button onClick={startTest} className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-light shadow-lg shadow-primary/30 transition-all">
              I Understand, Start Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col select-none">
      {/* Test Header */}
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-bold text-xl text-gray-900">{testInfo.title}</h1>
            <p className="text-xs text-gray-500 font-medium">{questions.length} Questions • {testInfo.totalMarks} Marks</p>
          </div>
          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-2 font-black text-2xl tracking-widest ${timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-gray-800'}`}>
              <Clock size={24} className={timeLeft < 300 ? 'text-red-500' : 'text-gray-400'} />
              {formatTime(timeLeft)}
            </div>
            <button 
              onClick={() => submitTest("Test Submitted", false, 0)}
              disabled={isSubmitting}
              className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-light transition-all disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Test"}
            </button>
          </div>
        </div>
      </header>

      {/* Questions Area */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-6 space-y-8 pb-32">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg font-bold text-gray-800 flex gap-4">
                <span className="w-8 h-8 rounded-full bg-blue-50 text-primary flex items-center justify-center flex-shrink-0">
                  {index + 1}
                </span>
                <span className="pt-1">{q.questionText}</span>
              </h3>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap">
                {q.marks} Mark{q.marks > 1 ? 's' : ''}
              </span>
            </div>

            <div className="space-y-3 pl-12">
              {['A', 'B', 'C', 'D'].map(optKey => {
                const optText = q[`option${optKey}`];
                if (!optText) return null;
                const isSelected = answers[q.id] === optKey;

                return (
                  <label 
                    key={optKey} 
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected ? "border-primary bg-primary/5" : "border-gray-100 hover:border-primary/30 hover:bg-gray-50"
                    }`}
                  >
                    <input 
                      type="radio" 
                      name={`question_${q.id}`} 
                      value={optKey}
                      checked={isSelected}
                      onChange={() => setAnswers({...answers, [q.id]: optKey})}
                      className="w-5 h-5 text-primary focus:ring-primary"
                    />
                    <span className="font-medium text-gray-700">{optText}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
