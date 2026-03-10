import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search users..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "8px",
        marginBottom: "20px",
        width: "250px",
        border: "1px solid #ccc",
        borderRadius: "4px"
      }}
    />
  );
}

export default SearchBar;