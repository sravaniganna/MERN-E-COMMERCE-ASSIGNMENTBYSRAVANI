import React from "react";

const Filters = ({ filters, setFilters }) => {
  const setField = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value, page: 1 }));
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        marginBottom: "1rem"
      }}
    >
      <input
        style={{ flex: "1 1 150px" }}
        type="text"
        placeholder="Search..."
        value={filters.search}
        onChange={(e) => setField("search", e.target.value)}
      />
      <select
        value={filters.category}
        onChange={(e) => setField("category", e.target.value)}
      >
        <option value="">All Categories</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Kids">Kids</option>
      </select>
      <select
        value={filters.size}
        onChange={(e) => setField("size", e.target.value)}
      >
        <option value="">All Sizes</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
      </select>
      <input
        type="number"
        placeholder="Min Price"
        value={filters.minPrice}
        onChange={(e) => setField("minPrice", e.target.value)}
        style={{ width: 100 }}
      />
      <input
        type="number"
        placeholder="Max Price"
        value={filters.maxPrice}
        onChange={(e) => setField("maxPrice", e.target.value)}
        style={{ width: 100 }}
      />
    </div>
  );
};

export default Filters;
