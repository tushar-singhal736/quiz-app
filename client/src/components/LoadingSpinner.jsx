import React from "react";

export const SkeletonCard = () => (
  <div className="card" style={{ padding: "1.375rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div className="skeleton" style={{ width: 42, height: 42, borderRadius: 10 }} />
      <div className="skeleton" style={{ width: 60, height: 20, borderRadius: 99 }} />
    </div>
    <div className="skeleton" style={{ width: "75%", height: 18 }} />
    <div className="skeleton" style={{ width: "90%", height: 14 }} />
    <div className="skeleton" style={{ width: "60%", height: 14 }} />
    <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "0.5rem", display: "flex", gap: "1rem" }}>
      <div className="skeleton" style={{ width: 50, height: 12 }} />
      <div className="skeleton" style={{ width: 60, height: 12 }} />
      <div className="skeleton" style={{ width: 55, height: 12 }} />
    </div>
  </div>
);

export const SkeletonText = ({ width = "100%", height = 16 }) => (
  <div className="skeleton" style={{ width, height }} />
);

const LoadingSpinner = ({ size = 36, message = "Loading..." }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "1rem",
      padding: "3rem",
      color: "var(--color-muted)",
    }}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--color-primary)"
      strokeWidth="2.5"
      strokeLinecap="round"
      style={{ animation: "spin 0.8s linear infinite" }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
    <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{message}</span>
  </div>
);

export default LoadingSpinner;
