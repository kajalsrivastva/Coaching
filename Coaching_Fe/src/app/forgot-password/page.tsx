"use client";
import { useState } from "react";
import Link from "next/link";
import { KeyRound, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import api, { endpoints } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [tokenInfo, setTokenInfo] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post(endpoints.auth.forgotPassword, { email });
      if (res.data.responseCode === 200) {
        setSuccess(true);
        // For demo purposes, the backend returns the token in responseData
        if (res.data.responseData?.token) {
          setTokenInfo(res.data.responseData.token);
        }
      } else {
        setError(res.data.responseMessage || "Failed to process request.");
      }
    } catch (err: any) {
      setError(err.response?.data?.responseMessage || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-12 px-8 shadow-xl shadow-gray-200/50 sm:rounded-3xl border border-gray-100 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <KeyRound size={32} className="text-primary" />
          </div>

          <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Forgot Password?</h2>
          <p className="text-sm text-gray-500 font-medium mb-8">
            Enter your registered email address and we'll help you reset your password.
          </p>

          {success ? (
            <div className="space-y-6">
              <div className="bg-green-50 text-green-700 p-4 rounded-2xl flex flex-col items-center gap-3 border border-green-100">
                <CheckCircle2 size={32} className="text-green-500" />
                <div className="font-bold">Reset Request Successful!</div>
                <p className="text-sm font-medium">Please proceed to reset your password using the generated token.</p>
              </div>

              {/* Token display removed to simulate real email flow */}

              <div className="bg-blue-50/80 border border-blue-100 p-4 rounded-xl text-center space-y-2">
                <p className="text-sm font-bold text-blue-900">
                  Didn't receive the email?
                </p>
                <p className="text-xs text-blue-700 font-medium">
                  Check your spam folder or try requesting another link after a few minutes.
                </p>
              </div>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100 text-left">
                  {error}
                </div>
              )}

              <div className="text-left">
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-5 py-3.5 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-medium transition-all"
                  placeholder="Enter your email"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-primary/20 text-sm font-bold text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Get Reset Link"}
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-gray-50">
            <Link href="/login" className="font-bold text-primary hover:text-primary-dark text-sm flex items-center justify-center gap-2">
              <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Minimal arrow component just for this file
const ArrowLeft = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
  </svg>
);
