export const SortFilter = ({ sortOrder, setSortOrder }) => (
  <button
    onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
    style={{
      padding: "8px 10px",
      borderRadius: "5px",
      border: "none",
      backgroundColor: "#3b82f6",
      boxShadow: "0 2px 8px 1px rgba(0, 0, 0, 0.1)",
      cursor: "pointer",
    }}
  >
    Sort: {sortOrder}
  </button>
);
