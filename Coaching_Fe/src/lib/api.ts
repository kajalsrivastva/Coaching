import axios from "axios";

// axios@1.15.0 - safe pinned version (1.14.1 was compromised in March 2026 supply chain attack)
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5166/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const isAdminRoute = window.location.pathname.startsWith("/admin");
    const token = localStorage.getItem(isAdminRoute ? "pcc_admin_token" : "pcc_token") || localStorage.getItem("pcc_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;

export const endpoints = {
  user: {
    profile: "/UserProfile/profile",
    updateProfile: "/UserProfile/update-profile",
    changePassword: "/UserProfile/change-password"
  },
  auth: {
    login: "/login",
    register: "/register-users",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
  },
  courses: {
    list: "/course",
    detail: (id: number) => `/course/${id}`,
    create: "/course",
    update: (id: number) => `/course/${id}`,
    delete: (id: number) => `/course/${id}`,
  },
  batches: {
    list: "/batch",
    byCourse: (courseId: number) => `/batch/by-course/${courseId}`,
    create: "/batch",
    update: (id: number) => `/batch/${id}`,
    delete: (id: number) => `/batch/${id}`,
  },
  enrollment: {
    submit: "/enroll",
    list: "/enrollment",
    myEnrollments: "/enrollment/my-enrollments",
    byBatch: (batchId: number) => `/enrollment/by-batch/${batchId}`,
    updateStatus: "/enrollment/update-status",
    update: (id: number) => `/enrollment/${id}`,
    delete: (id: number) => `/enrollment/${id}`,
    markAsPaid: (id: number) => `/enrollment/mark-as-paid/${id}`,
  },
  attendance: {
    mark: "/attendance/mark",
    byBatch: (batchId: number, date: string) => `/attendance/by-batch?batchId=${batchId}&date=${date}`,
    myAttendance: "/attendance/my-attendance"
  },
  mockTest: {
    list: "/test",
    create: "/test",
    addQuestions: (testId: number) => `/test/${testId}/questions`,
    getQuestions: (testId: number) => `/test/${testId}/questions`,
    updateQuestion: (questionId: number) => `/test/questions/${questionId}`,
    deleteQuestion: (questionId: number) => `/test/questions/${questionId}`,
    start: (testId: number) => `/test/${testId}/start`,
    submit: "/test/submit",
    myAttempts: "/test/my-attempts",
    allAttempts: "/test/all-attempts"
  },
  testimonials: {
    list: "/testimonial",
    featured: "/testimonial/featured",
    create: "/testimonial",
    update: (id: number) => `/testimonial/${id}`,
    delete: (id: number) => `/testimonial/${id}`,
  },
  contact: {
    submit: "/contact",
    list: "/contact",
    updateStatus: "/contact/update-status",
    delete: (id: number) => `/contact/${id}`,
  },
  siteSettings: {
    list: "/sitesettings",
    byGroup: (group: string) => `/sitesettings/group/${group}`,
    update: "/sitesettings",
    bulkUpdate: "/sitesettings/bulk",
  },
  studyMaterials: {
    list: "/StudyMaterial",
    byCourse: (courseId: number) => `/StudyMaterial/by-course/${courseId}`,
    create: "/StudyMaterial",
    update: (id: number) => `/StudyMaterial/${id}`,
    delete: (id: number) => `/StudyMaterial/${id}`,
  },
  upload: "/Upload"
};
