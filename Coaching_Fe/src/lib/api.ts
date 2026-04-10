import axios from "axios";

// axios@1.15.0 - safe pinned version (1.14.1 was compromised in March 2026 supply chain attack)
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://localhost:7132/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("pcc_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;

export const endpoints = {
  auth: {
    login: "/login",
    register: "/register-users",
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
  },
  enrollment: {
    submit: "/enroll",
    list: "/enrollment",
    byBatch: (batchId: number) => `/enrollment/by-batch/${batchId}`,
    updateStatus: "/enrollment/update-status",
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
  },
  siteSettings: {
    list: "/sitesettings",
    byGroup: (group: string) => `/sitesettings/group/${group}`,
    update: "/sitesettings",
    bulkUpdate: "/sitesettings/bulk",
  },
};
