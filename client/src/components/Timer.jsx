import React, { useEffect, useRef } from "react";
import { formatTime } from "../utils/helpers";

const Timer = ({ timeLeft, totalTime }) => {
  const barRef = useRef(null);
  const pct = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0;

  const color =
    pct > 50 ? "var(--color-primary)" :
    pct > 25 ? "var(--color-accent)" :
    "var(--color-danger)";

  const textColor =
    pct > 50 ? "var(--color-primary)" :
    pct > 25 ? "#d97706" :
    "var(--color-danger)";

  return (
    <div style={{ width: "100%" }}>
      {/* Time display */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.4rem",
        }}
      >
        <span style={{ fontSize: "0.78rem", color: "var(--color-muted)", fontWeight: 500 }}>
          Time Remaining
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "1rem",
            fontWeight: 600,
            color: textColor,
            transition: "color 0.3s ease",
            minWidth: 40,
            textAlign: "right",
          }}
        >
          {formatTime(timeLeft)}
        </span>
      </div>

      {/* Bar track */}
      <div
        style={{
          height: 6,
          background: "#e2e8f0",
          borderRadius: 99,
          overflow: "hidden",
        }}
      >
        <div
          ref={barRef}
          style={{
            height: "100%",
            borderRadius: 99,
            width: `${pct}%`,
            background: color,
            transition: "width 0.9s linear, background 0.4s ease",
          }}
        />
      </div>

      {/* Warning flash */}
      {timeLeft <= 5 && timeLeft > 0 && (
        <p
          style={{
            margin: "0.3rem 0 0",
            fontSize: "0.75rem",
            color: "var(--color-danger)",
            fontWeight: 600,
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          ⚠️ Time almost up!
        </p>
      )}
    </div>
  );
};

export default Timer;
