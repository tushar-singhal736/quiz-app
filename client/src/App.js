import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QuizProvider } from "./context/QuizContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import QuizzesPage from "./pages/QuizzesPage";
import QuizPlayPage from "./pages/QuizPlayPage";
import ResultPage from "./pages/ResultPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const NotFound = () => (
  <div style={{textAlign:"center",padding:"6rem 1.5rem"}}>
    <div style={{fontSize:"4rem",marginBottom:"1rem"}}>404</div>
    <h1 style={{fontSize:"1.5rem",fontWeight:800,marginBottom:"0.5rem"}}>Page not found</h1>
    <p style={{color:"var(--text3)",marginBottom:"2rem"}}>The page you're looking for doesn't exist.</p>
    <a href="/" className="btn btn-primary">Back to Home</a>
  </div>
);

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QuizProvider>
          <Router>
            <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",background:"var(--bg)"}}>
              <Navbar/>
              <main style={{flex:1}}>
                <Routes>
                  <Route path="/"            element={<HomePage/>}/>
                  <Route path="/quizzes"     element={<QuizzesPage/>}/>
                  <Route path="/quiz/:id"    element={<QuizPlayPage/>}/>
                  <Route path="/result/:id"  element={<ResultPage/>}/>
                  <Route path="/leaderboard" element={<LeaderboardPage/>}/>
                  <Route path="/login"       element={<LoginPage/>}/>
                  <Route path="/register"    element={<RegisterPage/>}/>
                  <Route path="*"            element={<NotFound/>}/>
                </Routes>
              </main>
              <Footer/>
            </div>
          </Router>
        </QuizProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
