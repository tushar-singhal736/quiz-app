import React from "react";

const ProgressBar = ({ current, total }) => {
  const pct = total > 0 ? ((current) / total) * 100 : 0;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.4rem",
        }}
      >
        <span style={{ fontSize: "0.78rem", color: "var(--color-muted)", fontWeight: 500 }}>
          Question Progress
        </span>
        <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--color-text)" }}>
          {current} / {total}
        </span>
      </div>
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
