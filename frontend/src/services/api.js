import axios from "axios";

// Use environment variable for API URL, fallback to localhost for development
// In production (Railway), VITE_API_URL should be set to: https://examplatform-production.up.railway.app/api
// Dev server (npm run dev) uses the local backend; production builds use Railway.
const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:4700/api"
    : "https://tls-academy-examplatform-production.up.railway.app/api");

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Questions API
export const questionsAPI = {
  getAll: () => api.get("/questions"),
  getById: (id) => api.get(`/questions/${id}`),
  getByNumber: (number) => api.get(`/questions/number/${number}`),
};

// Answers API
export const answersAPI = {
  startExam: (examInstanceId) => api.post("/answers/start", { examInstanceId }),
  submitAnswer: (data) => api.post("/answers/submit", data),
  getProgress: (sessionId) => api.get(`/answers/progress/${sessionId}`),
  submitExam: (sessionId) => api.post("/answers/finish", { sessionId }),
  getResult: (instanceId) => api.get(`/answers/result/${instanceId}`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: (instanceId) =>
    api.get(`/dashboard/stats?instanceId=${instanceId}`),
  getAllUsers: (instanceId) =>
    api.get(`/dashboard/users?instanceId=${instanceId}`),
  getUserDetails: (userId) => api.get(`/dashboard/users/${userId}`),
};

// Exam Instances API
export const examInstancesAPI = {
  getAll: () => api.get("/exam-instances"),
  getActive: () => api.get("/exam-instances/active"),
  getById: (id) => api.get(`/exam-instances/${id}`),
  create: (data) => api.post("/exam-instances", data),
  update: (id, data) => api.put(`/exam-instances/${id}`, data),
  delete: (id) => api.delete(`/exam-instances/${id}`),
};

// Auth API - add logout
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"),
  updateProfileImage: (profileImage) =>
    api.put("/auth/profile-image", { profileImage }),
};

export default api;
