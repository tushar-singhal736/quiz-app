import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Something went wrong";
    return Promise.reject(new Error(message));
  }
);

// ── Quiz endpoints ──
export const quizAPI = {
  getAll: () => api.get("/quizzes"),
  getById: (id) => api.get(`/quizzes/${id}`),
  getByDifficulty: (level) => api.get(`/quizzes/difficulty/${level}`),
  submit: (id, answers) => api.post(`/quizzes/${id}/submit`, { answers }),
  create: (data) => api.post("/quizzes", data),
};

// ── Score endpoints ──
export const scoreAPI = {
  submit: (data) => api.post("/scores", data),
  getGlobalLeaderboard: () => api.get("/scores/leaderboard"),
  getQuizLeaderboard: (quizId) => api.get(`/scores/leaderboard/${quizId}`),
};

export default api;
