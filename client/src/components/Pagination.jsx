import React from "react";

const Pagination = ({ page, pages, onChange }) => {
  if (pages <= 1) return null;
  const items = [];
  for (let i = 1; i <= pages; i++) {
    items.push(
      <button
        key={i}
        onClick={() => onChange(i)}
        style={{
          padding: "0.25rem 0.5rem",
          marginRight: "0.25rem",
          background: page === i ? "#111827" : "#e5e7eb",
          color: page === i ? "white" : "black",
          border: "none",
          cursor: "pointer"
        }}
      >
        {i}
      </button>
    );
  }
  return <div style={{ marginTop: "1rem" }}>{items}</div>;
};

export default Pagination;
