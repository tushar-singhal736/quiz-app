import React from "react";
import { useNavigate } from "react-router-dom";
import { getDifficultyClass, categoryIcon, truncate } from "../utils/helpers";

const QuizCard = ({ quiz }) => {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      style={{
        padding: "1.375rem",
        cursor: "pointer",
        transition: "transform 0.18s ease, box-shadow 0.18s ease",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "var(--shadow-md)";
      }}
      onClick={() => navigate(`/quiz/${quiz._id}`)}
    >
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 10,
            background: "var(--color-primary-light)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            flexShrink: 0,
          }}
        >
          {categoryIcon(quiz.category)}
        </div>
        <span className={`badge ${getDifficultyClass(quiz.difficulty)}`}>
          {quiz.difficulty}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3
          style={{
            margin: 0,
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--color-text)",
            lineHeight: 1.35,
          }}
        >
          {quiz.title}
        </h3>
        {quiz.description && (
          <p
            style={{
              margin: "0.3rem 0 0",
              fontSize: "0.84rem",
              color: "var(--color-muted)",
              lineHeight: 1.5,
            }}
          >
            {truncate(quiz.description, 80)}
          </p>
        )}
      </div>

      {/* Footer stats */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginTop: "auto",
          paddingTop: "0.5rem",
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <Stat icon="❓" label={`${quiz.totalQuestions} Qs`} />
        <Stat icon="🎮" label={`${quiz.playCount} plays`} />
        <Stat icon="📁" label={quiz.category} />
      </div>
    </div>
  );
};

const Stat = ({ icon, label }) => (
  <span
    style={{
      display: "flex",
      alignItems: "center",
      gap: "0.25rem",
      fontSize: "0.78rem",
      color: "var(--color-muted)",
    }}
  >
    <span style={{ fontSize: "0.85rem" }}>{icon}</span>
    {label}
  </span>
);

export default QuizCard;
