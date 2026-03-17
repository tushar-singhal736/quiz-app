import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import useTimer from "../hooks/useTimer";
import Timer from "../components/Timer";
import ProgressBar from "../components/ProgressBar";
import LoadingSpinner from "../components/LoadingSpinner";
import { getDifficultyClass, categoryIcon } from "../utils/helpers";

// ── Option labels ──────────────────────────────────────────
const LABELS = ["A", "B", "C", "D"];

// ── Main Page ──────────────────────────────────────────────
const QuizPlayPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    currentQuiz,
    currentQuestion,
    answers,
    timeLeft,
    loading,
    error,
    phase,
    startQuiz,
    answerQuestion,
    nextQuestion,
    submitQuiz,
    setTimeLeft,
    resetQuiz,
  } = useQuiz();

  const [playerName, setPlayerName] = useState("");
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);

  // Load quiz
  useEffect(() => {
    startQuiz(id);
    return () => {};
  }, [id, startQuiz]);

  // Sync selected answer when question changes
  useEffect(() => {
    setSelectedOption(answers[currentQuestion] ?? null);
    setShowExplanation(false);
    setAutoAdvance(false);
  }, [currentQuestion, answers]);

  const isLastQuestion =
    currentQuiz && currentQuestion === currentQuiz.questions.length - 1;

  const handleExpire = useCallback(() => {
    setAutoAdvance(true);
    if (isLastQuestion) {
      handleFinish();
    } else {
      nextQuestion();
    }
  }, [isLastQuestion, nextQuestion]);

  const handleTick = useCallback(
    (t) => setTimeLeft(t),
    [setTimeLeft]
  );

  const currentTimeLimit =
    currentQuiz?.questions[currentQuestion]?.timeLimit || 30;

  useTimer(
    currentTimeLimit,
    handleTick,
    handleExpire,
    phase === "quiz" && nameSubmitted && !autoAdvance
  );

  const handleSelect = (idx) => {
    if (selectedOption !== null) return;
    answerQuestion(idx);
    setSelectedOption(idx);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleFinish();
    } else {
      nextQuestion();
    }
  };

  const handleFinish = () => {
    const name = playerName || "Anonymous";
    submitQuiz(name);
  };

  // ── Phase: Result → redirect ─────────────────────────────
  useEffect(() => {
    if (phase === "result") navigate(`/result/${id}`);
  }, [phase, navigate, id]);

  // ── Loading ──────────────────────────────────────────────
  if (loading) return <LoadingSpinner message="Loading quiz..." />;

  if (error)
    return (
      <div style={{ maxWidth: 560, margin: "4rem auto", padding: "0 1.5rem", textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>⚠️</div>
        <h2>Couldn't load quiz</h2>
        <p style={{ color: "var(--color-muted)" }}>{error}</p>
        <button className="btn btn-primary" onClick={() => navigate("/quizzes")}>
          ← Back to Quizzes
        </button>
      </div>
    );

  if (!currentQuiz) return null;

  const question = currentQuiz.questions[currentQuestion];

  // ── Name gate ────────────────────────────────────────────
  if (!nameSubmitted) {
    return (
      <NameGate
        quiz={currentQuiz}
        playerName={playerName}
        setPlayerName={setPlayerName}
        onStart={() => setNameSubmitted(true)}
        onBack={() => { resetQuiz(); navigate("/quizzes"); }}
      />
    );
  }

  // ── Quiz UI ──────────────────────────────────────────────
  return (
    <div
      style={{
        maxWidth: 700,
        margin: "0 auto",
        padding: "2rem 1.5rem",
        animation: "slideUp 0.35s ease-out",
      }}
    >
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
        <button className="btn btn-ghost" style={{ fontSize: "0.85rem" }} onClick={() => { resetQuiz(); navigate("/quizzes"); }}>
          ← Exit
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className={`badge ${getDifficultyClass(currentQuiz.difficulty)}`}>
            {currentQuiz.difficulty}
          </span>
          <span
            style={{
              background: "var(--color-primary-light)",
              color: "var(--color-primary)",
              borderRadius: 8,
              padding: "0.2rem 0.65rem",
              fontSize: "0.78rem",
              fontWeight: 600,
            }}
          >
            {categoryIcon(currentQuiz.category)} {currentQuiz.category}
          </span>
        </div>
      </div>

      {/* Progress */}
      <div className="card" style={{ padding: "1.125rem 1.25rem", marginBottom: "1.25rem" }}>
        <ProgressBar current={currentQuestion + 1} total={currentQuiz.questions.length} />
        <div style={{ marginTop: "0.875rem" }}>
          <Timer timeLeft={timeLeft} totalTime={currentTimeLimit} />
        </div>
      </div>

      {/* Question card */}
      <div
        key={currentQuestion}
        className="card"
        style={{ padding: "1.75rem", marginBottom: "1rem", animation: "scaleIn 0.3s ease-out" }}
      >
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "var(--color-primary)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "0.625rem",
          }}
        >
          Question {currentQuestion + 1}
        </div>

        <h2 style={{ margin: "0 0 1.5rem", fontSize: "1.1rem", fontWeight: 600, lineHeight: 1.45 }}>
          {question.question}
        </h2>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {question.options.map((opt, idx) => {
            let cls = "option-btn";
            if (selectedOption !== null) {
              // After answering — we infer correctness by checking against submit result
              // For now we use selectedOption state. Actual correctness shown in result page.
              if (idx === selectedOption) cls += " selected";
            }
            return (
              <button
                key={idx}
                className={cls}
                disabled={selectedOption !== null}
                onClick={() => handleSelect(idx)}
              >
                <span
                  style={{
                    minWidth: 26,
                    height: 26,
                    borderRadius: 7,
                    background: selectedOption === idx ? "var(--color-primary)" : "#f1f5f9",
                    color: selectedOption === idx ? "#fff" : "var(--color-muted)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    transition: "all 0.15s",
                  }}
                >
                  {LABELS[idx]}
                </span>
                {opt.text}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && question.explanation && (
          <div
            style={{
              marginTop: "1rem",
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: 9,
              padding: "0.75rem 1rem",
              fontSize: "0.875rem",
              color: "#1e40af",
              lineHeight: 1.5,
              animation: "fadeIn 0.3s ease-out",
            }}
          >
            <span style={{ fontWeight: 600 }}>💡 Hint: </span>
            {question.explanation}
          </div>
        )}
      </div>

      {/* Action row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.8rem", color: "var(--color-muted)" }}>
          👤 {playerName || "Anonymous"}
        </span>
        <button
          className="btn btn-primary"
          disabled={selectedOption === null && !autoAdvance}
          onClick={handleNext}
        >
          {isLastQuestion ? "Finish Quiz 🏁" : "Next →"}
        </button>
      </div>
    </div>
  );
};

// ── Name Gate ─────────────────────────────────────────────
const NameGate = ({ quiz, playerName, setPlayerName, onStart, onBack }) => (
  <div
    style={{
      maxWidth: 520,
      margin: "3rem auto",
      padding: "0 1.5rem",
      animation: "slideUp 0.35s ease-out",
    }}
  >
    <div className="card" style={{ padding: "2.25rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
        <div style={{ fontSize: 40, marginBottom: "0.75rem" }}>
          {categoryIcon(quiz.category)}
        </div>
        <h2 style={{ margin: "0 0 0.4rem", fontSize: "1.3rem" }}>{quiz.title}</h2>
        <p style={{ margin: 0, color: "var(--color-muted)", fontSize: "0.875rem" }}>
          {quiz.questions.length} questions · {quiz.difficulty} difficulty
        </p>
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <label
          style={{
            display: "block",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: "0.4rem",
            color: "var(--color-text)",
          }}
        >
          Your Name (for leaderboard)
        </label>
        <input
          type="text"
          placeholder="Enter your name..."
          value={playerName}
          maxLength={30}
          onChange={(e) => setPlayerName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onStart()}
          style={{
            width: "100%",
            padding: "0.65rem 0.875rem",
            borderRadius: 9,
            border: "1.5px solid var(--color-border)",
            fontSize: "0.95rem",
            fontFamily: "'Inter', sans-serif",
            outline: "none",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--color-primary)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
          autoFocus
        />
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button className="btn btn-ghost" onClick={onBack} style={{ flex: 1 }}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={onStart} style={{ flex: 2 }}>
          Start Quiz ⚡
        </button>
      </div>
    </div>
  </div>
);

export default QuizPlayPage;
