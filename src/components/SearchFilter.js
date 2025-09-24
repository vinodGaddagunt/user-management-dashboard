import React, { useState } from "react";

const SearchFilter = ({ setSearchQuery, setFilters, filters }) => {
  const [showFilter, setShowFilter] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters({ ...localFilters, [name]: value });
  };

  const applyFilters = () => {
    setFilters(localFilters);
    setShowFilter(false);
  };

  const clearFilters = () => {
    const cleared = { name: "", email: "", username: "", phone: "" };
    setLocalFilters(cleared);
    setFilters(cleared);
  };

  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search..."
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button onClick={() => setShowFilter(!showFilter)}>
        {showFilter ? "Close Filters" : "Filters"}
      </button>

      {showFilter && (
        <div className="filter-popup">
          <input
            type="text"
            name="name"
            placeholder="Filter by Name"
            value={localFilters.name || ""}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            name="email"
            placeholder="Filter by Email"
            value={localFilters.email || ""}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            name="username"
            placeholder="Filter by Username"
            value={localFilters.username || ""}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            name="phone"
            placeholder="Filter by Phone"
            value={localFilters.phone || ""}
            onChange={handleFilterChange}
          />
          <div className="filter-buttons">
            <button onClick={applyFilters}>Apply</button>
            <button onClick={clearFilters}>Clear</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;
