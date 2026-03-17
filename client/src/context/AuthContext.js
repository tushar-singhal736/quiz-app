import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

const API = axios.create({ baseURL: "/api" });

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("quizz-user")); } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("quizz-token") || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    else delete API.defaults.headers.common["Authorization"];
  }, [token]);

  const register = async (name, email, password) => {
    setLoading(true); setError(null);
    try {
      const { data } = await API.post("/auth/register", { name, email, password });
      _saveSession(data);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg); return { success: false, message: msg };
    } finally { setLoading(false); }
  };

  const login = async (email, password) => {
    setLoading(true); setError(null);
    try {
      const { data } = await API.post("/auth/login", { email, password });
      _saveSession(data);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      setError(msg); return { success: false, message: msg };
    } finally { setLoading(false); }
  };

  const logout = () => {
    localStorage.removeItem("quizz-token");
    localStorage.removeItem("quizz-user");
    setUser(null); setToken(null);
    delete API.defaults.headers.common["Authorization"];
  };

  const _saveSession = (data) => {
    localStorage.setItem("quizz-token", data.token);
    localStorage.setItem("quizz-user", JSON.stringify(data.data));
    setToken(data.token); setUser(data.data);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, register, login, logout, setError }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
