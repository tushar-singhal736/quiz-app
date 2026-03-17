import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { getGrade, formatTime } from "../utils/helpers";

const ScoreRing = ({ percentage, size = 130 }) => {
  const r = (size - 16) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percentage / 100) * circumference;
  const { color } = getGrade(percentage);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth={10}
      />
      {/* Progress */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 1.2s ease-out" }}
      />
      {/* Text */}
      <text
        x={size / 2}
        y={size / 2 - 6}
        textAnchor="middle"
        fill={color}
        fontSize={size * 0.22}
        fontWeight="700"
        fontFamily="'DM Sans', sans-serif"
      >
        {percentage}%
      </text>
      <text
        x={size / 2}
        y={size / 2 + 14}
        textAnchor="middle"
        fill="#94a3b8"
        fontSize={size * 0.1}
        fontFamily="'Inter', sans-serif"
      >
        Score
      </text>
    </svg>
  );
};

const ResultPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { result, resetQuiz, fetchLeaderboard } = useQuiz();

  useEffect(() => {
    if (!result) { navigate("/quizzes"); return; }
    fetchLeaderboard(id);
  }, [result, id, navigate, fetchLeaderboard]);

  if (!result) return null;

  const { label, color } = getGrade(result.percentage);

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "0 auto",
        padding: "2rem 1.5rem",
        animation: "slideUp 0.4s ease-out",
      }}
    >
      {/* Score hero card */}
      <div className="card" style={{ padding: "2.25rem", textAlign: "center", marginBottom: "1.25rem" }}>
        <ScoreRing percentage={result.percentage} />

        <h2
          style={{
            margin: "1rem 0 0.3rem",
            fontSize: "1.5rem",
            color,
          }}
        >
          {label}
        </h2>
        <p style={{ margin: "0 0 1.5rem", color: "var(--color-muted)", fontSize: "0.9rem" }}>
          {result.playerName} · {result.quizTitle}
        </p>

        {/* Stats row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0.75rem",
            marginBottom: "1.5rem",
          }}
        >
          {[
            { label: "Correct", value: result.correctAnswers, icon: "✅" },
            { label: "Total Qs", value: result.totalQuestions, icon: "❓" },
            { label: "Time", value: formatTime(result.timeTaken), icon: "⏱️" },
            { label: "Status", value: result.passed ? "Passed" : "Failed", icon: result.passed ? "🏆" : "📖" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: "#f8fafc",
                borderRadius: 10,
                padding: "0.75rem 0.5rem",
                border: "1px solid var(--color-border)",
              }}
            >
              <div style={{ fontSize: 18, marginBottom: "0.2rem" }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "1rem", fontFamily: "'DM Sans', sans-serif" }}>
                {s.value}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--color-muted)", fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Pass/fail bar */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.78rem",
              color: "var(--color-muted)",
              marginBottom: "0.3rem",
            }}
          >
            <span>Your score</span>
            <span>Passing: {result.passingScore}%</span>
          </div>
          <div style={{ height: 8, background: "#e2e8f0", borderRadius: 99, overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                borderRadius: 99,
                width: `${result.percentage}%`,
                background: color,
                transition: "width 1s ease-out",
              }}
            />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-outline" onClick={() => navigate(`/leaderboard`)}>
            🏆 Leaderboard
          </button>
          <button
            className="btn btn-primary"
            onClick={() => { resetQuiz(); navigate(`/quiz/${id}`); }}
          >
            Retry Quiz ↺
          </button>
          <button className="btn btn-ghost" onClick={() => { resetQuiz(); navigate("/quizzes"); }}>
            All Quizzes
          </button>
        </div>
      </div>

      {/* Answer Review */}
      {result.results && (
        <div className="card" style={{ padding: "1.5rem" }}>
          <h3 style={{ margin: "0 0 1.25rem", fontSize: "1.05rem", fontWeight: 700 }}>
            Answer Review
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {result.results.map((r, i) => (
              <div
                key={i}
                style={{
                  borderRadius: 10,
                  border: `1.5px solid ${r.isCorrect ? "#a7f3d0" : "#fecaca"}`,
                  background: r.isCorrect ? "#f0fdf4" : "#fff5f5",
                  padding: "1rem 1.125rem",
                  animation: `slideUp 0.3s ease-out ${i * 0.05}s both`,
                }}
              >
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: "1rem", flexShrink: 0, marginTop: 1 }}>
                    {r.isCorrect ? "✅" : "❌"}
                  </span>
                  <span style={{ fontSize: "0.9rem", fontWeight: 600, lineHeight: 1.4 }}>
                    {i + 1}. {r.question}
                  </span>
                </div>

                <div style={{ paddingLeft: "1.5rem", fontSize: "0.83rem", display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                  {r.selectedOption && (
                    <span style={{ color: r.isCorrect ? "#065f46" : "#991b1b" }}>
                      Your answer: <strong>{r.selectedOption}</strong>
                    </span>
                  )}
                  {!r.isCorrect && (
                    <span style={{ color: "#065f46" }}>
                      Correct: <strong>{r.correctOption}</strong>
                    </span>
                  )}
                  {r.explanation && (
                    <span style={{ color: "#475569", marginTop: "0.2rem" }}>
                      💡 {r.explanation}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultPage;
