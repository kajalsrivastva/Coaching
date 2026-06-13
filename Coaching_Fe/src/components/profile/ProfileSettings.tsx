"use client";
import { useState, useEffect } from "react";
import api, { endpoints } from "@/lib/api";
import toast from "react-hot-toast";
import { User, Lock, RefreshCw, Save, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function ProfileSettings({ mode = "all" }: { mode?: "all" | "profile" | "password" }) {
  const { user, isAdmin, updateUser } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPass, setChangingPass] = useState(false);
  
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
  });

  const [passData, setPassData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get(endpoints.user.profile);
      if (res.data.responseCode === 200 && res.data.responseData) {
        setProfile({
          firstName: res.data.responseData.firstName || "",
          lastName: res.data.responseData.lastName || "",
          phoneNumber: res.data.responseData.phoneNumber || "",
          email: res.data.responseData.email || "",
        });
      }
    } catch {
      toast.error("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await api.put(endpoints.user.updateProfile, profile);
      if (res.data.responseCode === 200) {
        updateUser({
          firstName: profile.firstName,
          lastName: profile.lastName,
          phoneNumber: profile.phoneNumber
        });
        toast.success("Profile updated successfully!");
      } else {
        toast.error(res.data.responseMessage || "Failed to update profile.");
      }
    } catch {
      toast.error("An error occurred while updating profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passData.newPassword !== passData.confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }
    setChangingPass(true);
    try {
      const res = await api.post(endpoints.user.changePassword, {
        currentPassword: passData.currentPassword,
        newPassword: passData.newPassword,
      });
      if (res.data.responseCode === 200) {
        toast.success(res.data.responseMessage || "Password changed successfully!");
        setPassData({ currentPassword: "", newPassword: "", confirmPassword: "" });
        setTimeout(() => {
          router.push(isAdmin ? "/admin" : "/student-panel");
        }, 1500);
      } else {
        toast.error(res.data.responseMessage || "Failed to change password.");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.responseMessage || "An error occurred.");
    } finally {
      setChangingPass(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <RefreshCw className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
          {mode === "password" ? <Lock size={32} /> : <User size={32} />}
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-800">
            {mode === "password" ? "Change Password" : "My Profile"}
          </h1>
          <p className="text-gray-500 text-sm font-semibold">
            {mode === "password" 
              ? "Update your security credentials." 
              : "Manage your personal information."}
          </p>
        </div>
      </div>

      <div className={`grid gap-8 ${mode === "all" ? "md:grid-cols-2" : "md:grid-cols-1 max-w-2xl mx-auto"}`}>
        {/* Profile Info Form */}
        {(mode === "all" || mode === "profile") && (
        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/40 border border-gray-100/80 overflow-hidden">
          <div className="bg-primary/5 px-6 py-4 border-b border-gray-100 flex items-center gap-3">
            <div className="w-1.5 h-5 bg-primary rounded-full" />
            <h2 className="font-bold text-primary">Personal Details</h2>
          </div>
          
          <form onSubmit={handleUpdateProfile} className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">First Name</label>
                <input
                  type="text"
                  required
                  value={profile.firstName}
                  onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 text-sm transition-all bg-gray-50 hover:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">Last Name</label>
                <input
                  type="text"
                  required
                  value={profile.lastName}
                  onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 text-sm transition-all bg-gray-50 hover:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">Email Address (Read-Only)</label>
              <input
                type="email"
                readOnly
                value={profile.email}
                className="w-full border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-100 text-gray-500 font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">Phone Number</label>
              <input
                type="text"
                value={profile.phoneNumber}
                onChange={(e) => setProfile({...profile, phoneNumber: e.target.value})}
                className="w-full border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 text-sm transition-all bg-gray-50 hover:bg-white"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="w-full btn-primary py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 mt-4"
            >
              {savingProfile ? <RefreshCw className="animate-spin" size={16} /> : <Save size={16} />}
              Save Profile
            </button>
          </form>
        </div>
        )}

        {/* Change Password Form */}
        {(mode === "all" || mode === "password") && (
        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/40 border border-gray-100/80 overflow-hidden h-fit">
          <div className="bg-red-500/5 px-6 py-4 border-b border-red-500/10 flex items-center gap-3">
            <div className="w-1.5 h-5 bg-red-500 rounded-full" />
            <h2 className="font-bold text-red-600">Change Password</h2>
          </div>
          
          <form onSubmit={handleChangePassword} className="p-6 space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrentPass ? "text" : "password"}
                  required
                  value={passData.currentPassword}
                  onChange={(e) => setPassData({...passData, currentPassword: e.target.value})}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 pr-12 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 text-sm transition-all bg-gray-50 hover:bg-white"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPass(!showCurrentPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showCurrentPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">New Password</label>
              <div className="relative">
                <input
                  type={showNewPass ? "text" : "password"}
                  required
                  minLength={6}
                  value={passData.newPassword}
                  onChange={(e) => setPassData({...passData, newPassword: e.target.value})}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 pr-12 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 text-sm transition-all bg-gray-50 hover:bg-white"
                  placeholder="Min 6 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPass(!showNewPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showNewPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase">Confirm New Password</label>
              <div className="relative">
                <input
                  type={showConfirmPass ? "text" : "password"}
                  required
                  minLength={6}
                  value={passData.confirmPassword}
                  onChange={(e) => setPassData({...passData, confirmPassword: e.target.value})}
                  className="w-full border-gray-200 rounded-xl px-4 py-3 pr-12 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 text-sm transition-all bg-gray-50 hover:bg-white"
                  placeholder="Re-enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showConfirmPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={changingPass}
              className="w-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 border border-red-100 mt-4"
            >
              {changingPass ? <RefreshCw className="animate-spin" size={16} /> : <ShieldCheck size={16} />}
              Update Password
            </button>
          </form>
        </div>
        )}
      </div>
    </div>
  );
}
